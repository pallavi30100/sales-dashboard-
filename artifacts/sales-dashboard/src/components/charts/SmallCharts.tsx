import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useFilters } from '../../store/filterStore';
import { generateColors } from '../../lib/utils';
import { useDarkMode } from '../../hooks/use-dark-mode';

export function CategoryBarChart({ height = 300 }: { height?: number }) {
  const { filteredData, dispatch } = useFilters();
  const isDark = useDarkMode();

  const option = useMemo(() => {
    const grouped = new Map<string, number>();
    filteredData.forEach(r => {
      grouped.set(r.category, (grouped.get(r.category) || 0) + r.sales);
    });

    const sorted = Array.from(grouped.entries()).sort((a, b) => a[1] - b[1]);
    const categories = sorted.map(i => i[0]);
    const values = sorted.map(i => Number(i[1].toFixed(0)));
    const colors = generateColors(categories.length);

    return {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { top: 20, right: 30, bottom: 20, left: 100 },
      xAxis: { type: 'value', splitLine: { lineStyle: { type: 'dashed', color: 'rgba(150, 150, 150, 0.2)' } }, axisLabel: { formatter: '${value}' } },
      yAxis: { type: 'category', data: categories, axisTick: { show: false }, axisLine: { show: false } },
      series: [
        {
          name: 'Sales',
          type: 'bar',
          data: values.map((v, i) => ({ value: v, itemStyle: { color: colors[i % colors.length], borderRadius: [0, 4, 4, 0] } })),
          label: { show: true, position: 'right', formatter: '{c}' }
        }
      ],
      backgroundColor: 'transparent'
    };
  }, [filteredData]);

  const onEvents = {
    click: (params: any) => {
      dispatch({ type: 'SET_CROSS_FILTER', payload: { type: 'category', value: params.name } });
    }
  };

  return <ReactECharts option={option} style={{ height, width: '100%' }} onEvents={onEvents} theme={isDark ? 'dark' : undefined} />;
}

export function PaymentDonutChart({ height = 300 }: { height?: number }) {
  const { filteredData, dispatch } = useFilters();
  const isDark = useDarkMode();

  const option = useMemo(() => {
    const grouped = new Map<string, number>();
    filteredData.forEach(r => {
      grouped.set(r.paymentMode, (grouped.get(r.paymentMode) || 0) + r.sales);
    });

    const data = Array.from(grouped.entries()).map(([name, value]) => ({ name, value: Number(value.toFixed(0)) }));
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

    return {
      tooltip: { trigger: 'item', formatter: '{a} <br/>{b}: ${c} ({d}%)' },
      legend: { top: 'bottom' },
      series: [
        {
          name: 'Payment Mode',
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          itemStyle: { borderRadius: 4, borderColor: '#fff', borderWidth: 2 },
          label: { show: false, position: 'center' },
          emphasis: { label: { show: true, fontSize: '18', fontWeight: 'bold' } },
          labelLine: { show: false },
          data,
          color: colors
        }
      ],
      backgroundColor: 'transparent'
    };
  }, [filteredData]);

  const onEvents = {
    click: (params: any) => {
      dispatch({ type: 'SET_CROSS_FILTER', payload: { type: 'paymentMode', value: params.name } });
    }
  };

  return <ReactECharts option={option} style={{ height, width: '100%' }} onEvents={onEvents} theme={isDark ? 'dark' : undefined} />;
}
