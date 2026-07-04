import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useFilters } from '../../store/filterStore';
import { useDarkMode } from '../../hooks/use-dark-mode';

const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export function SalesComboChart({ height = 400 }: { height?: number }) {
  const { state, filteredData, dispatch } = useFilters();
  const isDark = useDarkMode();

  const option = useMemo(() => {
    // Group by Month (Year-Month) if multiple years, or just Month if single year
    const isMultiYear = state.selectedYears.length !== 1;
    
    // Grouping
    const grouped = new Map<string, { sales: number, profit: number }>();
    
    // Create sorted labels
    const labels = new Set<string>();

    filteredData.forEach(r => {
      const label = isMultiYear ? `${r.year}-${r.month.toString().padStart(2, '0')}` : ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][r.month - 1];
      labels.add(label);
      const curr = grouped.get(label) || { sales: 0, profit: 0 };
      grouped.set(label, { sales: curr.sales + r.sales, profit: curr.profit + r.profit });
    });

    const sortedLabels = Array.from(labels).sort();
    const salesData = sortedLabels.map(l => Number(grouped.get(l)!.sales.toFixed(0)));
    const profitData = sortedLabels.map(l => Number(grouped.get(l)!.profit.toFixed(0)));

    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'cross', crossStyle: { color: '#999' } }
      },
      toolbox: {
        feature: {
          dataView: { show: true, readOnly: false },
          magicType: { show: true, type: ['line', 'bar'] },
          restore: { show: true },
          saveAsImage: { show: true }
        }
      },
      legend: { data: ['Sales', 'Profit'] },
      grid: { top: 60, right: 60, bottom: 40, left: 60 },
      xAxis: [
        {
          type: 'category',
          data: sortedLabels,
          axisPointer: { type: 'shadow' }
        }
      ],
      yAxis: [
        {
          type: 'value',
          name: 'Sales',
          axisLabel: { formatter: '${value}' },
          splitLine: { lineStyle: { type: 'dashed', color: 'rgba(150, 150, 150, 0.2)' } }
        },
        {
          type: 'value',
          name: 'Profit',
          axisLabel: { formatter: '${value}' },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: 'Sales',
          type: 'bar',
          itemStyle: {
            color: '#3b82f6',
            borderRadius: [4, 4, 0, 0]
          },
          data: salesData
        },
        {
          name: 'Profit',
          type: 'line',
          yAxisIndex: 1,
          itemStyle: { color: '#10b981' },
          lineStyle: { width: 3 },
          smooth: true,
          data: profitData
        }
      ],
      backgroundColor: 'transparent'
    };
  }, [filteredData, state.selectedYears]);

  const onEvents = {
    click: (params: any) => {
      if (params.name) {
        const label: string = params.name;
        // label is 'Jan' (single year) or '2023-01' (multi year)
        let monthNum: number | null = null;
        if (label.includes('-')) {
          monthNum = parseInt(label.split('-')[1], 10);
        } else {
          monthNum = MONTH_NAMES.indexOf(label) + 1;
        }
        if (monthNum && monthNum > 0) {
          const current = state.selectedMonths;
          const next = current.includes(monthNum)
            ? current.filter(m => m !== monthNum)
            : [...current, monthNum];
          dispatch({ type: 'SET_MONTHS', payload: next });
        }
      }
    }
  };

  return (
    <ReactECharts 
      option={option} 
      style={{ height, width: '100%' }} 
      onEvents={onEvents}
      theme={isDark ? 'dark' : undefined}
    />
  );
}
