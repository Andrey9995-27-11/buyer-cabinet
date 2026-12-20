import type { Order, OrderItem, OrderView, PaymentStatus, Scenario } from '../types';

/**
 * Сумма по одной позиции в копейках. Для неподобранной позиции возвращает null —
 * такие позиции не имеют стоимости и не участвуют в итоге.
 */
export function calculateItemAmount(item: OrderItem): number | null {
  if (!item.matched || !item.offer) {
    return null;
  }
  return item.offer.unitPriceKopecks * item.quantity;
}

/**
 * Единственное место расчёта итоговой стоимости заявки.
 * Возвращает сумму в копейках или null, если не подобрана ни одна позиция.
 */
export function calculateOrderTotal(items: OrderItem[]): number | null {
  let total = 0;
  let matchedCount = 0;

  for (const item of items) {
    const amount = calculateItemAmount(item);
    if (amount !== null) {
      total += amount;
      matchedCount += 1;
    }
  }

  return matchedCount === 0 ? null : total;
}

/**
 * Превращает сценарий и исходные данные в представление для интерфейса.
 * Все вычисляемые значения (количество, прогресс, итог) считаются здесь и не хранятся в store.
 */
export function buildOrderView(
  scenario: Scenario,
  source: Order,
  paymentStatus: PaymentStatus = scenario.paymentStatus,
): OrderView {
  const matchedIds = new Set(scenario.matchedItemIds);

  const items: OrderItem[] = source.items.map((product) => {
    const matched = matchedIds.has(product.id) && product.offer !== null;
    return {
      id: product.id,
      lineNo: product.lineNo,
      requestedName: product.requestedName,
      requestedDetails: product.requestedDetails,
      quantity: product.quantity,
      unit: product.unit,
      matched,
      offer: matched ? product.offer : null,
    };
  });

  const totalCount = items.length;
  const matchedCount = items.filter((item) => item.matched).length;
  const pendingCount = totalCount - matchedCount;
  const total = calculateOrderTotal(items);

  return {
    scenario,
    items,
    matchedCount,
    pendingCount,
    totalCount,
    total,
    progressPercent: totalCount === 0 ? 0 : Math.round((matchedCount / totalCount) * 100),
    invoiceIssued: scenario.invoiceIssued,
    invoice: scenario.invoiceIssued ? source.invoice : null,
    stage: scenario.stage,
    paymentStatus,
    notice: scenario.notice,
  };
}
