import { useState } from 'react';
import Chart from 'react-apexcharts';
import { palette, useChartBase } from './chartTheme';

type Range = 'Month' | 'Week' | 'Day';

interface RangeData {
  categories: string[];
  revenue: number[];
  profit: number[];
}

const data: Record<Range, RangeData> = {
  Month: {
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    revenue: [42, 51, 47, 63, 58, 72, 69, 81, 76, 88, 94, 99],
    profit: [14, 18, 15, 22, 20, 27, 25, 31, 28, 34, 37, 40],
  },
  Week: {
    categories: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
    revenue: [18, 22, 19, 26, 24, 29, 27, 31],
    profit: [6, 8, 7, 9, 9, 11, 10, 12],
  },
  Day: {
    categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    revenue: [3.1, 3.6, 3.3, 4.2, 4.8, 6.1, 5.4],
    profit: [1.0, 1.2, 1.1, 1.5, 1.7, 2.3, 2.0],
  },
};

const ranges = Object.keys(data) as Range[];

export default function SalesStatistics() {
  const [range, setRange] = useState<Range>('Month');
  const { base, xaxis, labelStyle } = useChartBase();
  const d = data[range];

  return (
    <div className="card h-100">
      <div className="card-header">
        <div>
          <h3 className="card-title">Sales Statistics</h3>
          <div className="card-subtitle">Revenue vs. profit in $k</div>
        </div>
        <div className="segmented">
          {ranges.map((k) => (
            <button key={k} className={k === range ? 'active' : ''} onClick={() => setRange(k)}>{k}</button>
          ))}
        </div>
      </div>
      <div className="card-body pt-2">
        <div className="d-flex gap-4 mb-2 fs-7 fw-semibold">
          <span className="d-flex align-center gap-2"><span className="legend-bullet" style={{ background: palette.primary }} />Revenue</span>
          <span className="d-flex align-center gap-2"><span className="legend-bullet" style={{ background: palette.success }} />Profit</span>
        </div>
        <Chart
          type="bar"
          height={320}
          series={[
            { name: 'Revenue', data: d.revenue },
            { name: 'Profit', data: d.profit },
          ]}
          options={{
            ...base,
            colors: [palette.primary, palette.success],
            plotOptions: { bar: { columnWidth: '45%', borderRadius: 4, borderRadiusApplication: 'end' } },
            stroke: { show: true, width: 3, colors: ['transparent'] },
            xaxis: { ...xaxis, categories: d.categories },
            yaxis: { labels: { style: labelStyle, formatter: (v: number) => `$${v}k` } },
            tooltip: { ...base.tooltip, y: { formatter: (v: number) => `$${v}k` } },
          }}
        />
      </div>
    </div>
  );
}
