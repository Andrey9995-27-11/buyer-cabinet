import { App, Button, Tag } from 'antd';
import {
  CheckCircleOutlined,
  DownloadOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import { order } from '../../data';
import { useOrderStore } from '../../store/orderStore';
import type { OrderView } from '../../types';
import { downloadFile, resolvePublicUrl } from '../../utils/files';
import { formatMoney } from '../../utils/format';
import { getInvoicePendingMessage } from '../../utils/status';

interface InvoiceCardProps {
  view: OrderView;
}

export function InvoiceCard({ view }: InvoiceCardProps) {
  const { message } = App.useApp();
  const confirmOffer = useOrderStore((state) => state.confirmOffer);
  const { invoice, stage, total, invoiceIssued, matchedCount, pendingCount } = view;
  const needsCustomerAction = stage === 'awaiting_customer';

  const handleDownload = () => {
    if (!invoice) return;
    downloadFile(resolvePublicUrl(invoice.file), invoice.fileName);
    message.success({
      key: 'invoice-download',
      content: 'PDF-счёт скачивается…',
      duration: 2,
    });
  };

  const handleConfirmOffer = () => {
    confirmOffer();
    message.success({
      key: 'offer-confirm',
      content: 'Предложение подтверждено. Статус заявки изменён на «Завершена».',
      duration: 3.2,
    });
  };

  return (
    <section className="card side-card invoice-card" aria-labelledby="invoice-title">
      <div className="side-card__head">
        <span className="side-card__icon side-card__icon--teal" aria-hidden="true">
          <FileTextOutlined />
        </span>
        <div className="side-card__heading">
          <h2 id="invoice-title" className="side-card__title">
            Счёт на оплату
          </h2>
          <p className="side-card__subtitle">Документ для оплаты заявки</p>
        </div>
        <Tag
          className={`invoice-state-tag ${
            invoiceIssued ? 'invoice-state-tag--ready' : 'invoice-state-tag--empty'
          }`}
          bordered={false}
        >
          {invoiceIssued ? 'Выставлен' : 'Не выставлен'}
        </Tag>
      </div>

      {invoice ? (
        <div className="invoice-ready">
          <dl className="invoice-meta">
            <div>
              <dt>Номер</dt>
              <dd>№ {invoice.number}</dd>
            </div>
            <div className="invoice-meta__sum">
              <dt>Сумма к оплате</dt>
              <dd>{total !== null ? formatMoney(total) : '—'}</dd>
            </div>
          </dl>

          {needsCustomerAction && (
            <div className="invoice-action">
              <p className="invoice-action__text">
                Для продолжения работы подтвердите предложение.
              </p>
              <Button
                type="primary"
                size="large"
                block
                icon={<CheckCircleOutlined />}
                onClick={handleConfirmOffer}
              >
                Подтвердить предложение
              </Button>
            </div>
          )}

          <Button
            type={needsCustomerAction ? 'default' : 'primary'}
            size="large"
            block
            icon={<DownloadOutlined />}
            onClick={handleDownload}
          >
            Скачать PDF-счёт
          </Button>
          <p className="invoice-hint">
            {invoice.note ?? 'PDF-документ.'} Плательщик: {order.payer.companyName}.
          </p>
          {pendingCount > 0 && (
            <p className="invoice-hint invoice-hint--warning">
              В счёт включены {matchedCount} подобранных позиций. Позиции, ожидающие подбора,
              в счёт не входят и будут согласованы отдельно.
            </p>
          )}
        </div>
      ) : (
        <div className="invoice-empty">
          <div className="invoice-empty__icon" aria-hidden="true">
            <FileTextOutlined />
          </div>
          <div className="invoice-empty__title">Счёт ещё не выставлен</div>
          <p className="invoice-empty__text">{getInvoicePendingMessage(stage)}</p>
        </div>
      )}
    </section>
  );
}
