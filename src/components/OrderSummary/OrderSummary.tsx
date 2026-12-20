import { InfoCircleOutlined } from '@ant-design/icons';
import { Progress } from 'antd';
import type { OrderView } from '../../types';
import { formatMoney, pluralize } from '../../utils/format';
import { getTotalNote } from '../../utils/status';

interface OrderSummaryProps {
  view: OrderView;
}

export function OrderSummary({ view }: OrderSummaryProps) {
  const { matchedCount, totalCount, pendingCount, total, progressPercent, invoiceIssued, invoice } =
    view;
  const hasTotal = total !== null;
  const isPreliminary = hasTotal && !invoiceIssued;

  return (
    <section className="card side-card summary-card" aria-labelledby="summary-title">
      <div className="summary-card__head">
        <div>
          <h2 id="summary-title" className="side-card__title">
            Итог заявки
          </h2>
          <p className="side-card__subtitle">Стоимость подобранных позиций</p>
        </div>
        {pendingCount > 0 && hasTotal && !invoiceIssued && (
          <span className="summary-card__badge">Предварительно</span>
        )}
      </div>

      <div className="summary-card__value">
        <div className="summary-card__label">
          {invoiceIssued
            ? 'Стоимость по счёту'
            : hasTotal
              ? 'Предварительная стоимость'
              : 'Стоимость ещё не сформирована'}
        </div>
        <div className={`summary-card__total${hasTotal ? '' : ' summary-card__total--empty'}`}>
          {total !== null ? formatMoney(total) : '—'}
        </div>
      </div>

      <div className="summary-card__progress">
        <Progress
          percent={progressPercent}
          showInfo={false}
          strokeColor={{ from: '#22c55e', to: '#16a34a' }}
          trailColor="#edf0f5"
          size={['100%', 8]}
        />
        <div className="summary-card__progress-caption">
          <span>Подобрано позиций</span>
          <strong>
            {matchedCount} из {totalCount}
          </strong>
        </div>
      </div>

      <dl className="summary-card__rows">
        {matchedCount > 0 && total !== null && (
          <div>
            <dt>Сумма подобранных</dt>
            <dd>{formatMoney(total)}</dd>
          </div>
        )}
        {pendingCount > 0 && (
          <div>
            <dt>Ожидает подбора</dt>
            <dd className="summary-card__pending">
              {pendingCount} {pluralize(pendingCount, ['позиция', 'позиции', 'позиций'])}
              <span>не входит в сумму</span>
            </dd>
          </div>
        )}
        {invoiceIssued && invoice && (
          <div>
            <dt>Счёт</dt>
            <dd>№ {invoice.number}</dd>
          </div>
        )}
      </dl>

      <div
        className={`summary-note${isPreliminary ? ' summary-note--warning' : ''}`}
        role="note"
      >
        <InfoCircleOutlined />
        <p>
          {getTotalNote({
            matchedCount,
            pendingCount,
            invoiceIssued,
            invoiceNumber: invoice?.number,
          })}
        </p>
      </div>
    </section>
  );
}
