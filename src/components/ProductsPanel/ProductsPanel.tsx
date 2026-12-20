import { CheckCircleFilled, ClockCircleOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { Progress } from 'antd';
import type { OrderView } from '../../types';
import { ProductCards } from './ProductCards';
import { ProductsTable } from './ProductsTable';

interface ProductsPanelProps {
  view: OrderView;
}

export function ProductsPanel({ view }: ProductsPanelProps) {
  return (
    <section className="card products-panel" aria-labelledby="products-title">
      <div className="panel-head">
        <div>
          <h2 id="products-title" className="panel-title">
            Товарные позиции
          </h2>
          <p className="panel-subtitle">
            Исходные наименования покупателя и предложения поставщиков
          </p>
        </div>
        <div className="panel-stats">
          <span className="stat-chip stat-chip--success">
            <CheckCircleFilled /> Подобрано {view.matchedCount} из {view.totalCount}
          </span>
          {view.pendingCount > 0 && (
            <span className="stat-chip stat-chip--warning">
              <ClockCircleOutlined /> Ожидает подбора: {view.pendingCount}
            </span>
          )}
        </div>
      </div>

      <div className="products-progress">
        <Progress
          percent={view.progressPercent}
          showInfo={false}
          strokeColor={{ from: '#22c55e', to: '#16a34a' }}
          trailColor="#edf0f5"
          size={['100%', 7]}
        />
        <span className="products-progress__label">
          {view.matchedCount} из {view.totalCount} позиций подобрано
        </span>
      </div>

      {/* На десктопе — таблица, на мобильных — карточки (переключение через CSS-медиазапросы) */}
      <div className="products-table-view">
        <ProductsTable items={view.items} />
      </div>
      <div className="products-cards-view">
        <ProductCards items={view.items} />
      </div>

      <div className="products-footnote">
        <InfoCircleOutlined />
        <p>
          В колонке «Сумма» отображается стоимость только подобранных позиций. Позиции в статусе
          «Ожидает подбора» не имеют цены и не учитываются в итоговой стоимости.
        </p>
      </div>
    </section>
  );
}
