import React from 'react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { PackageOpen } from 'lucide-react';

export function PlaceholderPage({ title, description }: { title: string, description: string }) {
  return (
    <div className="p-4 md:p-8 h-full">
      <Card className="h-[calc(100vh-12rem)] flex flex-col items-center justify-center text-center p-8 bg-card border-dashed">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
          <PackageOpen className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-2xl font-bold mb-2">{title}</h2>
        <p className="text-muted-foreground max-w-md">
          {description}
        </p>
        <div className="mt-8 p-4 bg-muted/50 rounded-lg text-sm border border-border">
          <p className="font-medium text-foreground mb-1">Coming in next update</p>
          <p className="text-muted-foreground">This module is part of the Q3 release schedule.</p>
        </div>
      </Card>
    </div>
  );
}

export function SalesPage() { return <PlaceholderPage title="Sales Deep Dive" description="Detailed breakdowns of sales performance by channel, representative, and geographic hierarchy." />; }
export function CustomersPage() { return <PlaceholderPage title="Customer Analytics" description="Cohort analysis, lifetime value (LTV) models, and churn prediction metrics." />; }
export function ProductsPage() { return <PlaceholderPage title="Product Insights" description="Inventory turnover rates, product affinities, and category performance matrix." />; }
export function ProfitPage() { return <PlaceholderPage title="Profitability Engine" description="COGS tracking, margin waterfall analysis, and discount impact modeling." />; }
export function ForecastPage() { return <PlaceholderPage title="AI Forecasting" description="Machine-learning driven predictions for next quarter based on historical seasonality." />; }
export function ReportsPage() { return <PlaceholderPage title="Report Builder" description="Generate custom PDF/Excel reports or schedule automated email deliveries." />; }
export function SettingsPage() { return <PlaceholderPage title="Dashboard Settings" description="Configure default views, target thresholds, and user access permissions." />; }
