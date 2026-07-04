import React, { useMemo } from 'react';
import { DollarSign, ShoppingCart, Package, TrendingUp, Percent, BarChart2, Tag, Users, RefreshCw, UserPlus, Award, Activity, Target } from 'lucide-react';
import { useFilters } from '../store/filterStore';
import { KpiCard } from '../components/ui/KpiCard';
import { formatCurrency, formatNumber, formatPercent } from '../lib/utils';
import { SalesComboChart } from '../components/charts/SalesComboChart';
import { CategoryBarChart, PaymentDonutChart } from '../components/charts/SmallCharts';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { RecentOrdersTable } from '../components/tables/OrdersTable';
import { motion } from 'framer-motion';

export function OverviewPage() {
  const { filteredData } = useFilters();

  // Compute KPIs
  const kpis = useMemo(() => {
    let totalSales = 0;
    let totalOrders = 0;
    let totalQty = 0;
    let totalProfit = 0;
    let totalDiscount = 0;
    const uniqueCustomers = new Set();
    const productSales = new Map<string, number>();

    filteredData.forEach(r => {
      totalSales += r.sales;
      totalOrders += 1;
      totalQty += r.quantity;
      totalProfit += r.profit;
      totalDiscount += r.discount;
      uniqueCustomers.add(r.customer);
      
      productSales.set(r.product, (productSales.get(r.product) || 0) + r.sales);
    });

    const margin = totalSales > 0 ? totalProfit / totalSales : 0;
    const aov = totalOrders > 0 ? totalSales / totalOrders : 0;
    const avgDiscount = totalOrders > 0 ? totalDiscount / totalOrders : 0;
    
    let topProduct = { name: '-', sales: 0 };
    productSales.forEach((sales, name) => {
      if (sales > topProduct.sales) {
        topProduct = { name, sales };
      }
    });

    // Mock trend numbers for visual effect
    const getTrend = () => (Math.random() * 20 - 5); 

    // Fake sparkline data
    const getSparkline = () => Array.from({ length: 12 }, () => Math.random() * 100 + 20);

    return [
      { title: 'Total Sales', value: totalSales, formatFn: formatCurrency, icon: DollarSign, trend: getTrend(), sparkline: getSparkline() },
      { title: 'Total Profit', value: totalProfit, formatFn: formatCurrency, icon: TrendingUp, trend: getTrend(), sparkline: getSparkline() },
      { title: 'Total Orders', value: totalOrders, formatFn: formatNumber, icon: ShoppingCart, trend: getTrend(), sparkline: getSparkline() },
      { title: 'Profit Margin', value: margin, formatFn: formatPercent, icon: Percent, trend: getTrend(), sparkline: getSparkline() },
      { title: 'Avg Order Value', value: aov, formatFn: formatCurrency, icon: BarChart2, trend: getTrend() },
      { title: 'Total Quantity', value: totalQty, formatFn: formatNumber, icon: Package, trend: getTrend() },
      { title: 'Customers', value: uniqueCustomers.size, formatFn: formatNumber, icon: Users, trend: getTrend() },
      { title: 'Avg Discount', value: avgDiscount, formatFn: formatPercent, icon: Tag, trend: -Math.abs(getTrend()) },
    ];
  }, [filteredData]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      
      {/* KPI Cards Row */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {kpis.map((kpi, i) => (
          <motion.div key={i} variants={itemVariants}>
            <KpiCard
              title={kpi.title}
              value={kpi.value}
              formatFn={kpi.formatFn}
              icon={kpi.icon}
              trend={kpi.trend}
              trendLabel="vs last period"
              sparklineData={kpi.sparkline}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Main Chart Row */}
      <Card className="shadow-md">
        <CardHeader>Sales & Profit Trend</CardHeader>
        <CardContent className="pt-2">
          <SalesComboChart height={350} />
        </CardContent>
      </Card>

      {/* Two charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>Sales by Category</CardHeader>
          <CardContent className="pt-2">
            <CategoryBarChart height={300} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>Revenue by Payment Mode</CardHeader>
          <CardContent className="pt-2 flex items-center justify-center">
            <PaymentDonutChart height={300} />
          </CardContent>
        </Card>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>Recent Orders</CardHeader>
          <CardContent className="h-[400px]">
            <RecentOrdersTable />
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader>Top Products by Revenue</CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border h-[400px] overflow-y-auto">
              {/* Calculate top products */}
              {(() => {
                const map = new Map<string, { sales: number, profit: number }>();
                filteredData.forEach(r => {
                  const curr = map.get(r.product) || { sales: 0, profit: 0 };
                  map.set(r.product, { sales: curr.sales + r.sales, profit: curr.profit + r.profit });
                });
                const topList = Array.from(map.entries()).sort((a, b) => b[1].sales - a[1].sales).slice(0, 10);
                
                return topList.map((p, i) => (
                  <div key={p[0]} className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                        {i + 1}
                      </div>
                      <div className="font-medium text-sm max-w-[150px] truncate">{p[0]}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold">{formatCurrency(p[1].sales)}</div>
                      <div className="text-xs text-emerald-500 font-medium">
                        +{formatCurrency(p[1].profit)}
                      </div>
                    </div>
                  </div>
                ));
              })()}
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
