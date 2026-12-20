import { Steps } from 'antd';
import type { OrderStage } from '../../types';
import { STAGE_META, STAGE_SEQUENCE } from '../../utils/status';

interface StatusPipelineProps {
  stage: OrderStage;
}

const STEP_ITEMS = STAGE_SEQUENCE.map((step) => ({
  title: STAGE_META[step].label,
}));

/**
 * Шкала статусов обработки заявки на основе Steps из Ant Design.
 * На широких экранах — горизонтальная, на узких — вертикальная (переключение через CSS).
 */
export function StatusPipeline({ stage }: StatusPipelineProps) {
  const currentIndex = STAGE_SEQUENCE.indexOf(stage);
  const isAttention = stage === 'awaiting_customer';
  const stepsStatus = stage === 'completed' ? 'finish' : 'process';
  const className = `status-steps${isAttention ? ' status-steps--attention' : ''}`;

  return (
    <div className="status-steps-wrap" aria-label="Статусы обработки заявки">
      <Steps
        className={`${className} status-steps--horizontal`}
        current={currentIndex}
        status={stepsStatus}
        items={STEP_ITEMS}
        labelPlacement="vertical"
        responsive={false}
      />
      <Steps
        className={`${className} status-steps--vertical`}
        direction="vertical"
        current={currentIndex}
        status={stepsStatus}
        items={STEP_ITEMS}
        responsive={false}
      />
    </div>
  );
}
