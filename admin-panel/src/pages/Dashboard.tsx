import Toolbar from '../layout/Toolbar';
import { ExpectedEarnings, OrdersThisMonth, ActiveCustomers, SalesThisMonth } from '../widgets/StatWidgets';
import SalesStatistics from '../widgets/SalesStatistics';
import { TopProducts, RecentOrders, ActivityTimeline } from '../widgets/ListWidgets';

export default function Dashboard() {
  return (
    <>
      <Toolbar title="Dashboard" crumbs={['Dashboards']} />
      <div className="content">
        <div className="grid">
          <div className="col-3"><ExpectedEarnings /></div>
          <div className="col-3"><OrdersThisMonth /></div>
          <div className="col-3"><ActiveCustomers /></div>
          <div className="col-3"><SalesThisMonth /></div>

          <div className="col-8"><SalesStatistics /></div>
          <div className="col-4"><TopProducts /></div>

          <div className="col-8"><RecentOrders /></div>
          <div className="col-4"><ActivityTimeline /></div>
        </div>
      </div>
    </>
  );
}
