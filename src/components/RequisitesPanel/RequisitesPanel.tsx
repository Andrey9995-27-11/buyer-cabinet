import type { ReactNode } from 'react';
import { BankOutlined, ShopOutlined } from '@ant-design/icons';
import { order } from '../../data';
import type { Customer } from '../../types';

interface RequisitesCardProps {
  variant: 'customer' | 'payer';
  role: string;
  description: string;
  customer: Customer;
  icon: ReactNode;
}

interface RequisitesRowProps {
  label: string;
  value?: string;
  wide?: boolean;
}

function RequisitesRow({ label, value, wide }: RequisitesRowProps) {
  if (!value) return null;

  return (
    <div className={`requisites-list__row${wide ? ' requisites-list__row--wide' : ''}`}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function RequisitesCard({ variant, role, description, customer, icon }: RequisitesCardProps) {
  return (
    <article className={`card requisites-card requisites-card--${variant}`}>
      <div className="requisites-card__head">
        <span className="requisites-card__icon" aria-hidden="true">
          {icon}
        </span>
        <div>
          <div className="requisites-card__role">{role}</div>
          <h3 className="requisites-card__name">{customer.companyName}</h3>
          <p className="requisites-card__description">{description}</p>
        </div>
      </div>

      <dl className="requisites-list">
        <RequisitesRow label="ИНН" value={customer.inn} />
        <RequisitesRow label="КПП" value={customer.kpp} />
        <RequisitesRow label="ОГРН" value={customer.ogrn} />
        <RequisitesRow label="Юридический адрес" value={customer.legalAddress} wide />
        <RequisitesRow label="Контактное лицо" value={customer.contactPerson} wide />
        <RequisitesRow label="Телефон" value={customer.phone} />
        <RequisitesRow label="Email" value={customer.email} />
        <RequisitesRow label="Расчётный счёт" value={customer.checkingAccount} wide />
        <RequisitesRow label="Банк" value={customer.bankName} wide />
        <RequisitesRow label="БИК" value={customer.bik} />
        <RequisitesRow label="Корр. счёт" value={customer.correspondentAccount} />
        <RequisitesRow label="Основание" value={customer.contract} wide />
      </dl>

      {customer.note && <p className="requisites-card__note">{customer.note}</p>}
    </article>
  );
}

export function RequisitesPanel() {
  const isSameParty = order.customer.companyName === order.payer.companyName;

  return (
    <section className="requisites-section" aria-labelledby="requisites-title">
      <div className="section-heading">
        <h2 id="requisites-title" className="section-heading__title">
          Реквизиты сторон
        </h2>
        <p className="section-heading__subtitle">
          Покупатель, плательщик и банковские реквизиты для оплаты
        </p>
      </div>

      {isSameParty && (
        <p className="requisites-note">
          В учебных данных покупатель и плательщик — одно лицо.
        </p>
      )}

      <div className="requisites-grid">
        <RequisitesCard
          variant="customer"
          role="Покупатель"
          description="Оформляет заявку и принимает предложение"
          customer={order.customer}
          icon={<ShopOutlined />}
        />
        <RequisitesCard
          variant="payer"
          role="Плательщик"
          description={`На него выставлен счёт № ${order.invoice.number}`}
          customer={order.payer}
          icon={<BankOutlined />}
        />
      </div>
    </section>
  );
}
