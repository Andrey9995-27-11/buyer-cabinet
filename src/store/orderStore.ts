import { create } from 'zustand';
import { DEFAULT_SCENARIO_ID, getScenario } from '../data';
import type { PaymentStatus, ScenarioId } from '../types';

interface OrderState {
  /** В store хранится только выбранный сценарий и статус оплаты. Товары и суммы выводятся из них. */
  scenarioId: ScenarioId;
  /** Статус оплаты счёта — отдельная сущность, не входящая в статус обработки заявки. */
  paymentStatus: PaymentStatus;
  selectScenario: (scenarioId: ScenarioId) => void;
  /** Подтверждение предложения покупателем: заявка переходит в статус «Завершена». */
  confirmOffer: () => void;
  /** Демонстрационная частичная оплата счёта. */
  payPartially: () => void;
  /** Демонстрационная полная оплата счёта. */
  payInvoice: () => void;
}

export const useOrderStore = create<OrderState>((set, get) => ({
  scenarioId: DEFAULT_SCENARIO_ID,
  paymentStatus: getScenario(DEFAULT_SCENARIO_ID).paymentStatus,
  selectScenario: (scenarioId) =>
    set({ scenarioId, paymentStatus: getScenario(scenarioId).paymentStatus }),
  confirmOffer: () => {
    const current = getScenario(get().scenarioId);
    if (current.stage === 'awaiting_customer') {
      set({ scenarioId: 'completed' });
    }
  },
  payPartially: () => {
    const current = getScenario(get().scenarioId);
    if (current.invoiceIssued && get().paymentStatus === 'unpaid') {
      set({ paymentStatus: 'partially_paid' });
    }
  },
  payInvoice: () => {
    const current = getScenario(get().scenarioId);
    if (current.invoiceIssued) {
      set({ paymentStatus: 'paid' });
    }
  },
}));
