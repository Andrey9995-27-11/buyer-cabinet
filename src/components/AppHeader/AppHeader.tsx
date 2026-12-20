import { ShopOutlined } from '@ant-design/icons';
import logoUrl from '../../assets/logo.svg';
import { order } from '../../data';

export function AppHeader() {
  return (
    <header className="app-header">
      <div className="container app-header__inner">
        <div className="brand">
          <img className="brand__mark" src={logoUrl} alt="" width={42} height={42} />
          <div className="brand__text">
            <span className="brand__name">Учебный поставщик</span>
            <span className="brand__subtitle">Кабинет покупателя</span>
          </div>
        </div>

        <div className="company-chip">
          <span className="company-chip__icon" aria-hidden="true">
            <ShopOutlined />
          </span>
          <div className="company-chip__text">
            <span className="company-chip__label">Организация</span>
            <strong className="company-chip__name">{order.customer.companyName}</strong>
          </div>
        </div>
      </div>
    </header>
  );
}
