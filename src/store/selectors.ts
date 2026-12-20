import { useMemo } from 'react';
import { getScenario, order } from '../data';
import type { OrderView } from '../types';
import { buildOrderView } from '../utils/order';
import { useOrderStore } from './orderStore';

/** Производное представление заявки для выбранного демо-сценария. */
export function useOrderView(): OrderView {
  const scenarioId = useOrderStore((state) => state.scenarioId);
  const paymentStatus = useOrderStore((state) => state.paymentStatus);
  return useMemo(
    () => buildOrderView(getScenario(scenarioId), order, paymentStatus),
    [scenarioId, paymentStatus],
  );
}
