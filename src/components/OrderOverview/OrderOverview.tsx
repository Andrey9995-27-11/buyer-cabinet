import { Alert, App, Button } from 'antd';
import {
  CheckCircleOutlined,
  InboxOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import { order } from '../../data';
import { useOrderStore } from '../../store/orderStore';
import type { OrderView } from '../../types';
import {
  PAYMENT_META,
  STAGE_META,
  STAGE_SEQUENCE,
} from '../../utils/status';
import { StatusPill } from '../StatusPill/StatusPill';
import { StatusPipeline } from '../StatusPipeline/StatusPipeline';

interface OrderOverviewProps {
  view: OrderView;
}

export function OrderOverview({ view }: OrderOverviewProps) {
  const { message } = App.useApp();
  const confirmOffer = useOrderStore((state) => state.confirmOffer);

  const stageMeta = STAGE_META[view.stage];
  const paymentMeta = PAYMENT_META[view.paymentStatus];
  const stepNumber = STAGE_SEQUENCE.indexOf(view.stage) + 1;

  const handleConfirmOffer = () => {
    confirmOffer();
    message.success({
      key: 'offer-confirm',
      content: 'Предложение подтверждено. Статус заявки изменён на «Завершена».',
      duration: 3.2,
    });
  };

  return (
    <section className="card hero" aria-labelledby="order-title">
      <div className="hero__top">
        <div className="hero__intro">
          <div className="eyebrow">Заявка покупателя</div>
          <h1 id="order-title" className="hero__title">
            Заявка № {order.number}
          </h1>
          <div className="hero__meta">
            <span className="meta-item">
              <InboxOutlined /> Позиций: {view.totalCount}
            </span>
            <span className="meta-item">
              <SafetyCertificateOutlined /> Учебные данные
            </span>
          </div>
        </div>

        {/* Статус обработки заявки и статус оплаты счёта показываются отдельно и не смешиваются */}
        <div className="hero__statuses">
          <div className="hero__status">
            <span className="hero__status-caption">Статус заявки</span>
            <StatusPill meta={stageMeta} size="lg" />
          </div>
          <div className="hero__status">
            <span className="hero__status-caption">Оплата счёта</span>
            <StatusPill meta={paymentMeta} size="lg" />
          </div>
        </div>
      </div>

      <Alert
        className={`notice notice--${view.notice.tone}`}
        type={view.notice.tone}
        showIcon
        message={<span className="notice__title">{view.notice.title}</span>}
        description={view.notice.text}
        action={
          view.stage === 'awaiting_customer' ? (
            <Button
              type="primary"
              className="notice__action"
              icon={<CheckCircleOutlined />}
              onClick={handleConfirmOffer}
            >
              Подтвердить предложение
            </Button>
          ) : undefined
        }
      />

      <div className="hero__pipeline">
        <div className="hero__pipeline-head">
          <h2 className="section-title">Статусы обработки заявки</h2>
          <span className="hero__pipeline-caption">
            Шаг {stepNumber} из {STAGE_SEQUENCE.length}
          </span>
        </div>
        <StatusPipeline stage={view.stage} />
      </div>
    </section>
  );
}
