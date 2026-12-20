/** Статусы обработки заявки. Не включают статус оплаты — это отдельная сущность. */
export type OrderStage =
  | 'received'
  | 'processing'
  | 'offer_ready'
  | 'invoiced'
  | 'awaiting_customer'
  | 'completed';

/** Статусы оплаты счёта. Не смешиваются со статусами обработки заявки. */
export type PaymentStatus = 'unpaid' | 'partially_paid' | 'paid';

/** Реквизиты покупателя или плательщика. */
export interface Customer {
  companyName: string;
  inn: string;
  kpp: string;
  ogrn?: string;
  legalAddress: string;
  bankName?: string;
  bik?: string;
  checkingAccount?: string;
  correspondentAccount?: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  contract?: string;
  /** Пометка о том, что реквизиты учебные. */
  note?: string;
}

/** Предложение поставщика по конкретной позиции заявки. */
export interface SupplierOffer {
  name: string;
  article: string;
  manufacturer?: string;
  supplier: string;
  /** Цена за единицу в копейках — так же, как в исходных mock-данных. */
  unitPriceKopecks: number;
  /** Срок отгрузки в виде текста, например «2-3 рабочих дня после оплаты». */
  shippingEta?: string | null;
  matchNote?: string;
}

/** Исходная товарная позиция покупателя вместе с предложением поставщика. */
export interface Product {
  id: string;
  lineNo: number;
  requestedName: string;
  requestedDetails?: string;
  quantity: number;
  unit: string;
  /** Может быть null, если подходящий товар ещё не найден. */
  offer: SupplierOffer | null;
}

/** Счёт на оплату. */
export interface Invoice {
  number: string;
  dueDate?: string;
  /** Имя файла, которое увидит пользователь при скачивании. */
  fileName: string;
  /** Путь к файлу относительно public/. */
  file: string;
  /** Пометка о том, что счёт учебный. */
  note?: string;
}

export interface Order {
  id: string;
  number: string;
  customer: Customer;
  payer: Customer;
  invoice: Invoice;
  items: Product[];
  note?: string;
}

export type ScenarioId = OrderStage;

export type NoticeTone = 'info' | 'success' | 'warning';

/** Контекстное уведомление, которое показывается покупателю в текущем сценарии. */
export interface Notice {
  tone: NoticeTone;
  title: string;
  text: string;
}

/** Демонстрационный сценарий: полностью описывает состояние заявки. */
export interface Scenario {
  id: ScenarioId;
  label: string;
  shortLabel: string;
  hint: string;
  stage: OrderStage;
  paymentStatus: PaymentStatus;
  matchedItemIds: string[];
  invoiceIssued: boolean;
  notice: Notice;
}

/** Позиция заявки, подготовленная для отображения: offer виден только у подобранных позиций. */
export interface OrderItem extends Omit<Product, 'offer'> {
  matched: boolean;
  offer: SupplierOffer | null;
}

/** Производное представление заявки для интерфейса. */
export interface OrderView {
  scenario: Scenario;
  items: OrderItem[];
  matchedCount: number;
  pendingCount: number;
  totalCount: number;
  /** Итоговая стоимость подобранных позиций в копейках или null, если ничего не подобрано. */
  total: number | null;
  progressPercent: number;
  invoiceIssued: boolean;
  invoice: Invoice | null;
  stage: OrderStage;
  paymentStatus: PaymentStatus;
  notice: Notice;
}
