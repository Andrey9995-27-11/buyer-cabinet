import { App, Button, Popconfirm } from 'antd';
import { CreditCardOutlined, WalletOutlined } from '@ant-design/icons';
import { useOrderStore } from '../../store/orderStore';
import type { OrderView } from '../../types';
import { formatDate } from '../../utils/format';
import { getPaymentDescription, PAYMENT_META } from '../../utils/status';
import { StatusPill } from '../StatusPill/StatusPill';

interface PaymentCardProps {
  view: OrderView;
}

/** Статус оплаты счёта — отдельный блок, не смешиваемый со статусом обработки заявки. */
export function PaymentCard({ view }: PaymentCardProps) {
  const { message } = App.useApp();
  const payInvoice = useOrderStore((state) => state.payInvoice);
  const payPartially = useOrderStore((state) => state.payPartially);

  const { paymentStatus, invoiceIssued, invoice } = view;
  const meta = PAYMENT_META[paymentStatus];
  const dueDate = invoiceIssued && invoice ? invoice.dueDate : undefined;

  const handlePartialPay = () => {
    payPartially();
    message.success({
      key: 'invoice-paid',
      content: 'Частичная оплата подтверждена (демо). Статус оплаты: «Частично оплачен».',
      duration: 3,
    });
  };

  const handlePay = () => {
    payInvoice();
    message.success({
      key: 'invoice-paid',
      content: 'Оплата подтверждена (демо). Статус оплаты: «Оплачен».',
      duration: 3,
    });
  };

  return (
    <section className="card side-card payment-card" aria-labelledby="payment-title">
      <div className="side-card__head">
        <span className="side-card__icon side-card__icon--violet" aria-hidden="true">
          <WalletOutlined />
        </span>
        <div className="side-card__heading">
          <h2 id="payment-title" className="side-card__title">
            Оплата счёта
          </h2>
          <p className="side-card__subtitle">Отдельный статус оплаты</p>
        </div>
      </div>

      <div className="payment-card__status">
        <StatusPill meta={meta} />
      </div>

      <p className="payment-card__text">
        {getPaymentDescription(paymentStatus, invoiceIssued, dueDate)}
      </p>

      {invoiceIssued && dueDate && (
        <div className="payment-card__due">
          Срок оплаты: <strong>{formatDate(dueDate)}</strong>
        </div>
      )}

      {invoiceIssued && paymentStatus === 'unpaid' && (
        <Button size="large" block icon={<WalletOutlined />} onClick={handlePartialPay}>
          Оплатить часть (демо)
        </Button>
      )}

      {invoiceIssued && paymentStatus !== 'paid' && (
        <Popconfirm
          title={
            paymentStatus === 'partially_paid'
              ? 'Оплатить остаток счёта?'
              : 'Отметить счёт оплаченным?'
          }
          description="Демо-режим: реальная оплата не подключена. Статус оплаты счёта изменится на «Оплачен»."
          okText="Да, оплачено"
          cancelText="Отмена"
          onConfirm={handlePay}
        >
          <Button type="primary" size="large" block icon={<CreditCardOutlined />}>
            {paymentStatus === 'partially_paid'
              ? 'Оплатить остаток (демо)'
              : 'Оплатить счёт (демо)'}
          </Button>
        </Popconfirm>
      )}
    </section>
  );
}
