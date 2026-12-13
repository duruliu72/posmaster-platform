import Chart from 'react-apexcharts';
import Icon from '../components/Icon';
import { palette, useChartBase } from './chartTheme';
import type { Tone } from '../types';

function Trend({ value }: { value: number }) {
  const up = value >= 0;
  return (
    <span className={`badge ${up ? 'badge-light-success' : 'badge-light-danger'}`}>
      <Icon name={up ? 'arrowUp' : 'arrowDown'} size={12} strokeWidth={2.6} />
      {Math.abs(value)}%
    </span>
  );
}

export function ExpectedEarnings() {
  const { base, mode } = useChartBase();
  const series = [7660, 2820, 45257];
  const labels = ['Dine-in', 'Takeaway', 'Delivery'];
  const colors = [palette.danger, palette.primary, mode === 'dark' ? '#3a3b45' : '#e4e6ef'];
  return (
    <div className="card h-100">
      <div className="card-header card-header-stack">
        <div>
          <div className="d-flex align-center gap-2">
            <span className="fs-4 text-muted fw-semibold">$</span>
            <span className="stat-value">69,700</span>
            <Trend value={2.2} />
          </div>
          <div className="card-subtitle">Projected earnings this month</div>
        </div>
      </div>
      <div className="card-body d-flex align-center gap-4 pt-0">
        <Chart
          type="donut"
          width={110}
          height={110}
          series={series}
          options={{
            ...base,
            labels,
            colors,
            stroke: { width: 0 },
            plotOptions: { pie: { donut: { size: '72%' } } },
            states: { hover: { filter: { type: 'none' } } },
          }}
        />
        <div className="legend-list">
          {labels.map((l, i) => (
            <div key={l} className="legend-row">
              <span className="legend-bullet" style={{ background: colors[i] }} />
              <span className="text-muted flex-1">{l}</span>
              <span className="fw-bold">${series[i].toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function OrdersThisMonth() {
  const goal = 2280;
  const done = 1048;
  const pct = Math.round((done / goal) * 100);
  return (
    <div className="card h-100">
      <div className="card-header card-header-stack">
        <div>
          <div className="d-flex align-center gap-2">
            <span className="stat-value">1,836</span>
            <Trend value={-2.2} />
          </div>
          <div className="card-subtitle">Orders this month</div>
        </div>
      </div>
      <div className="card-body d-flex flex-column justify-end pt-0">
        <div className="d-flex justify-between fw-semibold fs-7 mb-2">
          <span>{(goal - done).toLocaleString()} to goal</span>
          <span className="text-muted">{pct}%</span>
        </div>
        <div className="progress"><div className="progress-bar bg-success" style={{ width: `${pct}%` }} /></div>
      </div>
    </div>
  );
}

export function ActiveCustomers() {
  const people = ['JM', 'SK', 'AR', 'LT', 'PN'];
  const tones: Tone[] = ['primary', 'success', 'warning', 'danger', 'info'];
  return (
    <div className="card card-gradient h-100">
      <div className="card-header card-header-stack">
        <div>
          <div className="stat-value text-white">357</div>
          <div className="card-subtitle text-white-75">Active customers today</div>
        </div>
      </div>
      <div className="card-body d-flex flex-column justify-end pt-0">
        <div className="fw-semibold text-white-75 fs-7 mb-3">Top regulars</div>
        <div className="avatar-group">
          {people.map((p, i) => (
            <span key={p} className={`avatar avatar-sm bg-${tones[i]}`}>{p}</span>
          ))}
          <span className="avatar avatar-sm avatar-more">+42</span>
        </div>
      </div>
    </div>
  );
}

export function SalesThisMonth() {
  const { base, xaxis } = useChartBase();
  return (
    <div className="card h-100">
      <div className="card-header card-header-stack">
        <div>
          <div className="d-flex align-center gap-2">
            <span className="fs-4 text-muted fw-semibold">$</span>
            <span className="stat-value">14,094</span>
            <Trend value={4.5} />
          </div>
          <div className="card-subtitle">Sales this week</div>
        </div>
      </div>
      <div className="card-body p-0 chart-bleed">
        <Chart
          type="area"
          height={110}
          series={[{ name: 'Sales', data: [1900, 2400, 1700, 2900, 2300, 3600, 3100] }]}
          options={{
            ...base,
            chart: { ...base.chart, sparkline: { enabled: true } },
            colors: [palette.primary],
            stroke: { curve: 'smooth', width: 2.5 },
            fill: { type: 'gradient', gradient: { opacityFrom: 0.35, opacityTo: 0, stops: [0, 90] } },
            xaxis: { ...xaxis, categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
            tooltip: { ...base.tooltip, y: { formatter: (v: number) => `$${v.toLocaleString()}` } },
          }}
        />
      </div>
    </div>
  );
}
