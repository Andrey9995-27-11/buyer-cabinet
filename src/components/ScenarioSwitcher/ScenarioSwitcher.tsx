import { App, Segmented, Select } from 'antd';
import { ExperimentOutlined } from '@ant-design/icons';
import { getScenario, scenarios } from '../../data';
import { useOrderStore } from '../../store/orderStore';
import { useOrderView } from '../../store/selectors';
import type { ScenarioId } from '../../types';

const SCENARIO_OPTIONS = scenarios.map((scenario) => ({
  value: scenario.id,
  label: scenario.shortLabel,
}));

export function ScenarioSwitcher() {
  const { message } = App.useApp();
  const scenarioId = useOrderStore((state) => state.scenarioId);
  const selectScenario = useOrderStore((state) => state.selectScenario);
  const view = useOrderView();
  const { scenario } = view;

  const handleChange = (nextId: ScenarioId) => {
    if (nextId === scenarioId) return;

    const next = getScenario(nextId);
    selectScenario(nextId);

    const type = next.notice.tone === 'warning' ? 'warning' : next.notice.tone === 'success' ? 'success' : 'info';
    message.open({
      key: 'scenario-switch',
      type,
      content: `${next.label}: ${next.notice.title}`,
      duration: 2.6,
    });
  };

  return (
    <section className="demo-panel" aria-label="Демонстрационные сценарии">
      <div className="demo-panel__head">
        <div className="demo-panel__title">
          <span className="demo-panel__icon" aria-hidden="true">
            <ExperimentOutlined />
          </span>
          <div>
            <div className="demo-panel__name">
              Демо-режим <span className="demo-panel__badge">прототип</span>
            </div>
            <p className="demo-panel__subtitle">
              Переключайте состояние заявки — статусы, товары, сумма, уведомления и счёт обновятся без перезагрузки
            </p>
          </div>
        </div>

        <div className="demo-panel__current">
          <span>Текущий сценарий</span>
          <strong>{scenario.label}</strong>
        </div>
      </div>

      <div className="demo-panel__controls">
        <div className="demo-panel__segmented">
          <Segmented
            block
            size="large"
            value={scenarioId}
            options={SCENARIO_OPTIONS}
            onChange={(value) => handleChange(value as ScenarioId)}
            aria-label="Выбор демонстрационного сценария"
          />
        </div>
        <div className="demo-panel__select">
          <Select<ScenarioId>
            size="large"
            value={scenarioId}
            options={SCENARIO_OPTIONS}
            onChange={handleChange}
            style={{ width: '100%' }}
            aria-label="Выбор демонстрационного сценария"
          />
        </div>
      </div>

      <p className="demo-panel__hint">{scenario.hint}</p>
    </section>
  );
}
