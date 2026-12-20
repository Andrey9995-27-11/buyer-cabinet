SHELL := /bin/bash
.DEFAULT_GOAL := help

# Локальная конфигурация деплоя; можно переопределить через окружение или make BUCKET=...
-include deploy.env

BUCKET ?= buyer-cabinet-853933
YC ?= yc
DIST := dist
SITE_URL ?= https://$(BUCKET).website.yandexcloud.net/

.PHONY: help env install dev typecheck build preview clean check-yc \
	bucket-create bucket-website upload deploy

help: ## Показать список команд
	@printf 'Команды:\n'
	@awk 'BEGIN {FS = ":.*## "} /^[a-zA-Z0-9_-]+:.*## / {printf "  %-16s %s\n", $$1, $$2}' $(MAKEFILE_LIST)
	@printf '\nПеременные: BUCKET=%s YC=%s SITE_URL=%s\n' '$(BUCKET)' '$(YC)' '$(SITE_URL)'

env: ## Создать локальный deploy.env из deploy.env.example
	@if [ -f deploy.env ]; then \
		echo "deploy.env уже существует — не перезаписываю."; \
	else \
		cp deploy.env.example deploy.env; \
		echo "Создан deploy.env из deploy.env.example."; \
	fi

install: ## Установить зависимости по package-lock.json
	npm ci

dev: ## Запустить dev-сервер (http://localhost:5173)
	@test -d node_modules || { echo "Сначала выполните: make install" >&2; exit 1; }
	npm run dev

typecheck: ## Проверить типы TypeScript
	@test -d node_modules || { echo "Сначала выполните: make install" >&2; exit 1; }
	npm run typecheck

build: ## Собрать статику в каталог dist/
	@test -d node_modules || { echo "Сначала выполните: make install" >&2; exit 1; }
	npm run build

preview: ## Локально открыть собранный dist/
	@test -d node_modules || { echo "Сначала выполните: make install" >&2; exit 1; }
	@test -f $(DIST)/index.html || { echo "Сначала выполните: make build" >&2; exit 1; }
	npm run preview

clean: ## Удалить каталог dist/
	rm -rf $(DIST)

check-yc:
	@command -v "$(YC)" >/dev/null 2>&1 || { echo "Не найден $(YC) (Yandex Cloud CLI). Установите и авторизуйте: https://yandex.cloud/ru/docs/cli/quickstart" >&2; exit 1; }

bucket-create: check-yc ## Однократно: создать публичный бакет BUCKET
	$(YC) storage bucket create $(BUCKET) --public-read

bucket-website: check-yc ## Однократно: включить хостинг статики в бакете
	$(YC) storage bucket update $(BUCKET) \
		--website-settings '{"index":"index.html","error":"index.html"}'

upload: check-yc ## Загрузить уже собранный dist/ в бакет BUCKET
	@test -f $(DIST)/index.html || { echo "Каталог $(DIST) не собран. Выполните: make build" >&2; exit 1; }
	@set -euo pipefail; \
	count=0; \
	while IFS= read -r file; do \
		rel="$${file#$(DIST)/}"; \
		case "$$rel" in \
			*.html) ct="text/html; charset=utf-8" ;; \
			*.js)   ct="application/javascript; charset=utf-8" ;; \
			*.css)  ct="text/css; charset=utf-8" ;; \
			*.svg)  ct="image/svg+xml" ;; \
			*.pdf)  ct="application/pdf" ;; \
			*.json) ct="application/json; charset=utf-8" ;; \
			*.md)   ct="text/markdown; charset=utf-8" ;; \
			*.ico)  ct="image/x-icon" ;; \
			*.png)  ct="image/png" ;; \
			*)      ct="application/octet-stream" ;; \
		esac; \
		echo "  $$rel ($$ct)"; \
		$(YC) storage s3 cp "$$file" "s3://$(BUCKET)/$$rel" \
			--content-type "$$ct" --only-show-errors; \
		count=$$((count + 1)); \
	done < <(find $(DIST) -type f | sort); \
	echo "Загружено файлов: $$count"; \
	echo "Демо: $(SITE_URL)"

deploy: env ## Установить зависимости, собрать и загрузить статику в бакет
	npm ci
	npm run build
	@$(MAKE) --no-print-directory upload
