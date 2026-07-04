import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter, Redirect } from 'wouter';

import { FilterProvider } from './store/filterStore';
import { Shell } from './components/layout/Shell';
import { OverviewPage } from './pages/overview';
import { SalesPage, CustomersPage, ProductsPage, ProfitPage, ForecastPage, ReportsPage, SettingsPage } from './pages/other';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Redirect to="/overview" />} />
      <Route path="/overview" component={OverviewPage} />
      <Route path="/sales" component={SalesPage} />
      <Route path="/customers" component={CustomersPage} />
      <Route path="/products" component={ProductsPage} />
      <Route path="/profit" component={ProfitPage} />
      <Route path="/forecast" component={ForecastPage} />
      <Route path="/reports" component={ReportsPage} />
      <Route path="/settings" component={SettingsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <FilterProvider>
            <Shell>
              <Router />
            </Shell>
          </FilterProvider>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
