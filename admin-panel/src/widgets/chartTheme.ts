import type { ApexOptions } from 'apexcharts';
import { useTheme } from '../components/ThemeContext';
import type { ThemeMode, Tone } from '../types';

export const palette: Record<Tone, string> = {
  primary: '#1b84ff',
  success: '#17c653',
  warning: '#f6c000',
  danger: '#f8285a',
  info: '#7239ea',
};

export interface ChartBase {
  mode: ThemeMode;
  /** Shared options (chart, theme, grid, tooltip, legend, dataLabels). */
  base: ApexOptions;
  /** Base x-axis config; spread and add `categories`. */
  xaxis: ApexXAxis;
  /** Axis label style for y-axes. */
  labelStyle: { colors: string; fontSize: string };
}

/** Base ApexCharts options shared by every chart, aware of light/dark mode. */
export function useChartBase(): ChartBase {
  const { mode } = useTheme();
  const dark = mode === 'dark';
  const text = dark ? '#808290' : '#99a1b7';
  const border = dark ? '#26272f' : '#f1f1f4';
  const labelStyle = { colors: text, fontSize: '12px' };

  return {
    mode,
    labelStyle,
    xaxis: {
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: labelStyle },
    },
    base: {
      chart: { fontFamily: 'inherit', toolbar: { show: false }, background: 'transparent', parentHeightOffset: 0 },
      theme: { mode },
      dataLabels: { enabled: false },
      legend: { show: false },
      grid: { borderColor: border, strokeDashArray: 4, yaxis: { lines: { show: true } } },
      tooltip: { theme: mode, style: { fontSize: '12px' } },
    },
  };
}
