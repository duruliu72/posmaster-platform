import Card from '../components/Card';
import Icon from '../components/Icon';
import type { Tone } from '../types';

interface Product {
  name: string;
  cat: string;
  sold: number;
  revenue: number;
  tone: Tone;
  pct: number;
}

const products: Product[] = [
  { name: 'Flat White', cat: 'Coffee', sold: 1284, revenue: 5136, tone: 'primary', pct: 92 },
  { name: 'Butter Croissant', cat: 'Bakery', sold: 982, revenue: 3437, tone: 'warning', pct: 74 },
  { name: 'Matcha Latte', cat: 'Tea', sold: 761, revenue: 3424, tone: 'success', pct: 61 },
  { name: 'Avocado Toast', cat: 'Kitchen', sold: 544, revenue: 4896, tone: 'danger', pct: 48 },
  { name: 'Cold Brew', cat: 'Coffee', sold: 498, revenue: 2241, tone: 'info', pct: 40 },
];

export function TopProducts() {
  return (
    <Card title="Top Products" subtitle="Best sellers this month" className="h-100">
      <div className="list">
        {products.map((p) => (
          <div key={p.name} className="list-item">
            <span className={`symbol symbol-45 bg-light-${p.tone} text-${p.tone}`}>
              <Icon name="tag" size={20} />
            </span>
            <div className="flex-1 min-w-0">
              <div className="fw-bold text-truncate">{p.name}</div>
              <div className="text-muted fs-7">{p.cat} &middot; {p.sold.toLocaleString()} sold</div>
              <div className="progress progress-thin mt-2">
                <div className={`progress-bar bg-${p.tone}`} style={{ width: `${p.pct}%` }} />
              </div>
            </div>
            <div className="fw-bold text-end">${p.revenue.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

type OrderStatus = 'Completed' | 'Pending' | 'Refunded' | 'Processing';
type PaymentMethod = 'Card' | 'Cash' | 'Wallet';

interface Order {
  id: string;
  customer: string;
  items: number;
  total: number;
  method: PaymentMethod;
  status: OrderStatus;
}

const orders: Order[] = [
  { id: '#10482', customer: 'Jamie Morgan', items: 3, total: 42.5, method: 'Card', status: 'Completed' },
  { id: '#10481', customer: 'Sana Khan', items: 1, total: 6.25, method: 'Cash', status: 'Completed' },
  { id: '#10480', customer: 'Alex Rivera', items: 5, total: 78.9, method: 'Card', status: 'Pending' },
  { id: '#10479', customer: 'Lena Torres', items: 2, total: 18.0, method: 'Wallet', status: 'Refunded' },
  { id: '#10478', customer: 'Priya Nair', items: 4, total: 51.75, method: 'Card', status: 'Completed' },
  { id: '#10477', customer: 'Owen Blake', items: 2, total: 13.4, method: 'Cash', status: 'Processing' },
];

const statusTone: Record<OrderStatus, Tone> = {
  Completed: 'success',
  Pending: 'warning',
  Refunded: 'danger',
  Processing: 'primary',
};
const initials = (n: string) => n.split(' ').map((s) => s[0]).join('');
const avatarTones: Tone[] = ['primary', 'success', 'warning', 'danger', 'info'];

export function RecentOrders() {
  return (
    <Card
      title="Recent Orders"
      subtitle="Latest transactions across all registers"
      className="h-100"
      toolbar={<a href="#orders" className="btn btn-light btn-sm">View all</a>}
    >
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th className="text-end">Items</th>
              <th className="text-end">Total</th>
              <th>Payment</th>
              <th className="text-end">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o, i) => {
              const tone = avatarTones[i % avatarTones.length];
              return (
                <tr key={o.id}>
                  <td className="fw-bold">{o.id}</td>
                  <td>
                    <div className="d-flex align-center gap-3">
                      <span className={`avatar avatar-sm bg-light-${tone} text-${tone}`}>{initials(o.customer)}</span>
                      <span className="fw-semibold">{o.customer}</span>
                    </div>
                  </td>
                  <td className="text-end text-muted">{o.items}</td>
                  <td className="text-end fw-bold">${o.total.toFixed(2)}</td>
                  <td className="text-muted">{o.method}</td>
                  <td className="text-end">
                    <span className={`badge badge-light-${statusTone[o.status]}`}>{o.status}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

interface ActivityEvent {
  time: string;
  tone: Tone;
  text: string;
}

const activity: ActivityEvent[] = [
  { time: '08:42', tone: 'success', text: 'Register 2 opened by Sana with $200 float' },
  { time: '09:15', tone: 'primary', text: 'Order #10470 paid by card — $64.20' },
  { time: '10:03', tone: 'warning', text: 'Stock alert: Oat Milk below 10 units' },
  { time: '11:30', tone: 'danger', text: 'Refund issued on order #10461' },
  { time: '12:10', tone: 'info', text: 'New promo "Lunch Combo" activated' },
  { time: '13:45', tone: 'success', text: 'Supplier delivery received: 24 items' },
];

export function ActivityTimeline() {
  return (
    <Card title="Activity" subtitle="Today's store events" className="h-100">
      <div className="timeline">
        {activity.map((a) => (
          <div key={a.time} className="timeline-item">
            <div className="timeline-time">{a.time}</div>
            <div className={`timeline-badge border-${a.tone}`} />
            <div className="timeline-content">{a.text}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
