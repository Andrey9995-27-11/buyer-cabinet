import { CheckCircleFilled, ClockCircleOutlined } from '@ant-design/icons';
import { Tag } from 'antd';
import type { OrderItem } from '../../types';
import { formatMoney } from '../../utils/format';
import { calculateItemAmount } from '../../utils/order';
import { ProductMatch } from './ProductMatch';

interface ProductCardsProps {
  items: OrderItem[];
}

/** Карточное представление позиций для смартфонов и узких экранов. */
export function ProductCards({ items }: ProductCardsProps) {
  return (
    <div className="product-cards">
      {items.map((item) => {
        const amount = calculateItemAmount(item);

        return (
          <article
            key={item.id}
            className={`product-card${item.matched ? '' : ' product-card--pending'}`}
          >
            <div className="product-card__head">
              <span className="product-card__no">
                Позиция {String(item.lineNo).padStart(2, '0')}
              </span>
              {item.matched ? (
                <Tag
                  className="card-status-tag card-status-tag--done"
                  bordered={false}
                  icon={<CheckCircleFilled />}
                >
                  Подобран
                </Tag>
              ) : (
                <Tag
                  className="card-status-tag card-status-tag--pending"
                  bordered={false}
                  icon={<ClockCircleOutlined />}
                >
                  Ожидает подбора
                </Tag>
              )}
            </div>

            <ProductMatch item={item} />

            <dl className="product-card__stats">
              <div>
                <dt>Количество</dt>
                <dd>
                  {item.quantity} {item.unit}
                </dd>
              </div>
              <div>
                <dt>Цена</dt>
                <dd>
                  {item.matched && item.offer ? formatMoney(item.offer.unitPriceKopecks) : '—'}
                </dd>
              </div>
              <div>
                <dt>Сумма</dt>
                <dd className={amount !== null ? 'product-card__amount' : ''}>
                  {amount !== null ? formatMoney(amount) : '—'}
                </dd>
              </div>
              <div>
                <dt>Отгрузка</dt>
                <dd>
                  {item.matched && item.offer?.shippingEta ? item.offer.shippingEta : '—'}
                </dd>
              </div>
            </dl>
          </article>
        );
      })}
    </div>
  );
}
