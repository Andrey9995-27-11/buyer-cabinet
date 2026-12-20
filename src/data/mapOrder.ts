import rawOrder from '../../public/order.json';
import type { Customer, Order, Product, SupplierOffer } from '../types';

/**
 * Типы исходного mock-файла public/order.json.
 * Он импортируется напрямую и приводится к модели приложения в mapSourceOrder().
 */
interface RawPayer {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
}

interface RawInvoice {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
}

interface RawItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: string;
}

interface RawOrder {
  number: string;
  paymentStatus: string;
  processedCount: number;
  totalCount: number;
  currency: string;
  totalKopecks: number;
  payer: RawPayer;
  invoice: RawInvoice;
  items: RawItem[];
  processingNote: string;
}

/**
 * Бренд учебного поставщика для интерфейса. В order.json наименования организации
 * поставщика нет (supplierName в позициях — это наименование предложенного товара).
 */
const SUPPLIER_BRAND = 'Учебный поставщик';

function mapPayer(payer: RawPayer): Customer {
  return {
    companyName: payer.name,
    inn: payer.inn,
    kpp: payer.kpp,
    legalAddress: payer.address,
    email: payer.email,
    note: payer.note,
  };
}

function mapItem(item: RawItem): Product {
  const id = `p-${String(item.id).padStart(2, '0')}`;
  const offer: SupplierOffer | null =
    item.status === 'matched' && item.supplierName && item.unitPriceKopecks !== null
      ? {
          name: item.supplierName,
          article: item.supplierSku ?? '—',
          supplier: SUPPLIER_BRAND,
          unitPriceKopecks: item.unitPriceKopecks,
          shippingEta: item.shippingEta,
        }
      : null;

  return {
    id,
    lineNo: item.id,
    requestedName: item.clientName,
    quantity: item.quantity,
    unit: item.unit,
    offer,
  };
}

/** Превращает исходный mock в типизированную модель Order. */
function mapSourceOrder(source: RawOrder): Order {
  const customer = mapPayer(source.payer);

  return {
    id: `order-${source.number}`,
    number: source.number,
    note: 'Учебная заявка. Все данные вымышленные.',
    customer,
    payer: mapPayer(source.payer),
    invoice: {
      number: source.invoice.number,
      fileName: source.invoice.filename,
      file: source.invoice.filename,
      note: source.invoice.note,
    },
    items: source.items.map(mapItem),
  };
}

export const order: Order = mapSourceOrder(rawOrder);
