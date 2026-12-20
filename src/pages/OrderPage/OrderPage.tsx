import { AppFooter } from '../../components/AppFooter/AppFooter';
import { AppHeader } from '../../components/AppHeader/AppHeader';
import { InvoiceCard } from '../../components/InvoiceCard/InvoiceCard';
import { OrderOverview } from '../../components/OrderOverview/OrderOverview';
import { OrderSummary } from '../../components/OrderSummary/OrderSummary';
import { PaymentCard } from '../../components/PaymentCard/PaymentCard';
import { ProductsPanel } from '../../components/ProductsPanel/ProductsPanel';
import { RequisitesPanel } from '../../components/RequisitesPanel/RequisitesPanel';
import { ScenarioSwitcher } from '../../components/ScenarioSwitcher/ScenarioSwitcher';
import { useOrderView } from '../../store/selectors';

export function OrderPage() {
  const view = useOrderView();

  return (
    <div className="page">
      <AppHeader />

      <main className="page__main">
        <div className="container page__stack">
          <ScenarioSwitcher />

          <OrderOverview view={view} />

          <div className="order-layout">
            <ProductsPanel view={view} />

            <aside className="order-sidebar" aria-label="Итог заявки, счёт и оплата">
              <OrderSummary view={view} />
              <InvoiceCard view={view} />
              <PaymentCard view={view} />
            </aside>
          </div>

          <RequisitesPanel />
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
