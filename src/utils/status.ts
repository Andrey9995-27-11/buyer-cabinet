import type { OrderStage, PaymentStatus } from '../types';
import { formatDate, pluralize } from './format';

export interface StatusMeta {
  label: string;
  hint: string;
  color: string;
  background: string;
}

/**
 * Последовательность статусов обработки заявки — от поступления до завершения.
 * Статус оплаты сюда не входит: это отдельная сущность PaymentStatus.
 */
export const STAGE_SEQUENCE: OrderStage[] = [
  'received',
  'processing',
  'offer_ready',
  'invoiced',
  'awaiting_customer',
  'completed',
];

export const STAGE_META: Record<OrderStage, StatusMeta> = {
  received: {
    label: 'Заявка получена',
    hint: 'Заявка создана и ожидает начала обработки.',
    color: '#1d4ed8',
    background: '#eaf1ff',
  },
  processing: {
    label: 'В обработке',
    hint: 'Менеджер проверяет заявку, подбирает товары и аналоги, уточняет наличие и цены.',
    color: '#0b63ce',
    background: '#e8f3ff',
  },
  offer_ready: {
    label: 'Предложение готово',
    hint: 'Подбор товаров завершён, клиенту доступно подготовленное предложение.',
    color: '#6d28d9',
    background: '#f1ebff',
  },
  invoiced: {
    label: 'Счёт выставлен',
    hint: 'Сформирован счёт на оплату, доступный для скачивания в PDF.',
    color: '#0e7490',
    background: '#e3f6fb',
  },
  awaiting_customer: {
    label: 'Ожидается действие покупателя',
    hint: 'Для продолжения работы требуется действие покупателя — например, подтверждение предложения.',
    color: '#b45309',
    background: '#fff1dc',
  },
  completed: {
    label: 'Завершена',
    hint: 'Работа с заявкой полностью завершена.',
    color: '#15803d',
    background: '#e7f8ee',
  },
};

export const PAYMENT_META: Record<PaymentStatus, StatusMeta> = {
  unpaid: {
    label: 'Не оплачен',
    hint: 'Оплата по счёту ещё не поступала.',
    color: '#b45309',
    background: '#fff1dc',
  },
  partially_paid: {
    label: 'Частично оплачен',
    hint: 'По счёту поступила частичная оплата.',
    color: '#1d4ed8',
    background: '#eaf1ff',
  },
  paid: {
    label: 'Оплачен',
    hint: 'Оплата по счёту получена в полном объёме.',
    color: '#15803d',
    background: '#e7f8ee',
  },
};

/** Пояснение, почему счёт ещё нельзя скачать. */
export function getInvoicePendingMessage(stage: OrderStage): string {
  switch (stage) {
    case 'received':
      return 'Заявка создана и ожидает начала обработки. Счёт появится после подбора товаров и выставления.';
    case 'processing':
      return 'Менеджер проверяет заявку и подбирает товары. Счёт появится после завершения подбора и выставления; позиции, ожидающие подбора, в него не войдут.';
    case 'offer_ready':
      return 'Подбор товаров завершён, предложение готово. Счёт будет выставлен после согласования — PDF-счёт появится здесь.';
    default:
      return 'Счёт ещё не выставлен.';
  }
}

/** Текст для блока оплаты — отдельно от статусов обработки заявки. */
export function getPaymentDescription(
  paymentStatus: PaymentStatus,
  invoiceIssued: boolean,
  dueDate?: string,
): string {
  switch (paymentStatus) {
    case 'unpaid':
      if (!invoiceIssued) {
        return 'Счёт ещё не выставлен — оплата пока не требуется.';
      }
      return dueDate
        ? `Счёт выставлен, оплата ещё не поступала. Оплатить до ${formatDate(dueDate)}.`
        : 'Счёт выставлен, оплата ещё не поступала.';
    case 'partially_paid':
      return dueDate
        ? `По счёту поступила частичная оплата. Остаток нужно оплатить до ${formatDate(dueDate)}.`
        : 'По счёту поступила частичная оплата. Остаток суммы ожидает оплаты.';
    case 'paid':
      return 'Оплата по счёту поступила в полном объёме.';
  }
}

interface TotalNoteParams {
  matchedCount: number;
  pendingCount: number;
  invoiceIssued: boolean;
  invoiceNumber?: string;
}

/** Пояснение к итоговой стоимости: предварительная она или уже зафиксирована в счёте. */
export function getTotalNote({
  matchedCount,
  pendingCount,
  invoiceIssued,
  invoiceNumber,
}: TotalNoteParams): string {
  if (matchedCount === 0) {
    return 'Стоимость появится, когда менеджер подберёт первые позиции.';
  }

  if (invoiceIssued) {
    const base = invoiceNumber
      ? `Стоимость зафиксирована в счёте № ${invoiceNumber}.`
      : 'Стоимость зафиксирована в счёте.';

    if (pendingCount > 0) {
      const pendingWord = pluralize(pendingCount, ['позиция', 'позиции', 'позиций']);
      const verb = pendingCount === 1 ? 'ожидает' : 'ожидают';
      const notIncluded = pendingCount === 1 ? 'не входит' : 'не входят';
      return `${base} В счёт включены только подобранные позиции: ${pendingCount} ${pendingWord} ещё ${verb} подбора и в сумму счёта ${notIncluded}.`;
    }

    return base;
  }

  if (pendingCount > 0) {
    const tail =
      pendingCount === 1
        ? 'после подбора оставшейся позиции'
        : `после подбора оставшихся позиций (${pendingCount})`;
    return `Итоговая стоимость предварительная: она рассчитана по подобранным позициям и может измениться ${tail}.`;
  }

  return 'Все позиции подобраны. Сумма предварительная — окончательная стоимость фиксируется в счёте после подтверждения предложения.';
}
