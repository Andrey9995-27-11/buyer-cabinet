import { ArrowDownOutlined, CheckCircleFilled, ClockCircleOutlined } from '@ant-design/icons';
import { Tag } from 'antd';
import type { OrderItem } from '../../types';

interface ProductMatchProps {
  item: OrderItem;
}

/**
 * Ключевой блок позиции: явно связывает исходное наименование покупателя
 * с подобранным товаром поставщика либо показывает состояние ожидания подбора.
 */
export function ProductMatch({ item }: ProductMatchProps) {
  const { matched, offer } = item;

  return (
    <div className={`match ${matched ? 'match--done' : 'match--pending'}`}>
      <div className="match__request">
        <span className="match__label">Товар покупателя</span>
        <div className="match__request-name">{item.requestedName}</div>
        {item.requestedDetails && (
          <div className="match__request-details">{item.requestedDetails}</div>
        )}
      </div>

      {matched && offer ? (
        <>
          <div className="match__divider" aria-hidden="true">
            <span className="match__divider-line" />
            <span className="match__divider-badge">
              <ArrowDownOutlined /> Подобрано
            </span>
            <span className="match__divider-line" />
          </div>

          <div className="match__offer">
            <div className="match__offer-head">
              <span className="match__label match__label--offer">
                <CheckCircleFilled /> Предложение поставщика
              </span>
              <Tag className="supplier-tag" bordered={false}>
                {offer.supplier}
              </Tag>
            </div>
            <div className="match__offer-name">{offer.name}</div>
            <div className="match__offer-meta">
              <span>Арт. {offer.article}</span>
              {offer.manufacturer && (
                <>
                  <span className="meta-dot" aria-hidden="true" />
                  <span>{offer.manufacturer}</span>
                </>
              )}
            </div>
            {offer.matchNote && <div className="match__note">{offer.matchNote}</div>}
          </div>
        </>
      ) : (
        <div className="match__pending">
          <span className="match__pending-icon" aria-hidden="true">
            <ClockCircleOutlined />
          </span>
          <div>
            <div className="match__pending-title">Ожидает подбора</div>
            <p className="match__pending-text">
              Менеджер подбирает подходящий товар у поставщиков. Позиция пока не имеет стоимости
              и не учитывается в итоговой сумме.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
