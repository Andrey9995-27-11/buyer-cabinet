import { Table } from 'antd';
import type { TableProps } from 'antd';
import { TruckOutlined } from '@ant-design/icons';
import type { OrderItem } from '../../types';
import { formatKopecks } from '../../utils/format';
import { calculateItemAmount } from '../../utils/order';
import { ProductMatch } from './ProductMatch';

interface ProductsTableProps {
  items: OrderItem[];
}

/** Табличное представление позиций для десктопа и планшетов. */
export function ProductsTable({ items }: ProductsTableProps) {
  const columns: TableProps<OrderItem>['columns'] = [
    {
      title: '№',
      key: 'lineNo',
      width: 48,
      align: 'center',
      render: (_, item) => <span className="table-line-no">{String(item.lineNo).padStart(2, '0')}</span>,
    },
    {
      title: 'Товар покупателя и предложение поставщика',
      key: 'match',
      render: (_, item) => <ProductMatch item={item} />,
    },
    {
      title: 'Кол-во',
      key: 'quantity',
      width: 76,
      align: 'right',
      render: (_, item) => (
        <span className="table-qty">
          <strong>{item.quantity}</strong>
          <span>{item.unit}</span>
        </span>
      ),
    },
    {
      title: 'Цена, ₽',
      key: 'price',
      width: 104,
      align: 'right',
      render: (_, item) =>
        item.matched && item.offer ? (
          <span className="table-price">{formatKopecks(item.offer.unitPriceKopecks)}</span>
        ) : (
          <span className="table-dash">—</span>
        ),
    },
    {
      title: 'Сумма, ₽',
      key: 'amount',
      width: 116,
      align: 'right',
      render: (_, item) => {
        const amount = calculateItemAmount(item);
        return amount !== null ? (
          <strong className="table-amount">{formatKopecks(amount)}</strong>
        ) : (
          <span className="table-dash">—</span>
        );
      },
    },
    {
      title: 'Отгрузка',
      key: 'shipment',
      width: 156,
      render: (_, item) =>
        item.matched && item.offer?.shippingEta ? (
          <span className="table-shipment">
            <TruckOutlined />
            <span>{item.offer.shippingEta}</span>
          </span>
        ) : (
          <span className="table-dash">—</span>
        ),
    },
  ];

  return (
    <Table<OrderItem>
      className="products-table"
      columns={columns}
      dataSource={items}
      rowKey="id"
      pagination={false}
      tableLayout="fixed"
      rowClassName={(item) => (item.matched ? '' : 'products-table__row--pending')}
    />
  );
}
