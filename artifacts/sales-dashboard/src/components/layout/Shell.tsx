import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'wouter';
import { 
  BarChart2, Users, Package, DollarSign, TrendingUp, 
  FileText, Settings, Menu, X, Sun, Moon, Maximize, 
  RefreshCw, Search
} from 'lucide-react';
import { useFilters } from '../../store/filterStore';
import { cn } from '../../lib/utils';
import { Sidebar } from './Sidebar';

export function TopHeader() {
  const [time, setTime] = useState(new Date());
  const { state, dispatch } = useFilters();
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleDark = () => {
    const root = document.documentElement;
    if (root.classList.contains('dark')) {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate refresh by forcing a re-render or minor data jitter in a real app
    // Here we just toggle a small loading state
    setTimeout(() => setIsRefreshing(false), 500);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  return (
    <header className="h-16 bg-[#0f172a] text-slate-100 flex items-center justify-between px-4 sticky top-0 z-50 shadow-md">
      {/* Left: Logo & Title */}
      <div className="flex items-center gap-3 w-1/3">
        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
          <BarChart2 className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-xl font-bold tracking-tight hidden sm:block">SalesIQ</h1>
        <span className="hidden md:inline-block ml-2 text-sm text-slate-400 font-medium">| Executive Dashboard</span>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-md w-1/3 px-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search orders, customers..." 
            className="w-full bg-slate-800 border border-slate-700 rounded-md py-1.5 pl-9 pr-4 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={state.searchQuery}
            onChange={(e) => dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value })}
          />
        </div>
      </div>

      {/* Right: Actions & Time */}
      <div className="flex items-center justify-end gap-4 w-1/3">
        <div className="hidden lg:flex flex-col items-end mr-4">
          <span className="text-sm font-medium">{time.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
          <span className="text-xs text-slate-400 font-mono">{time.toLocaleTimeString()}</span>
        </div>

        <div className="flex items-center gap-1">
          <button 
            onClick={handleRefresh}
            className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
            title="Refresh Data"
          >
            <RefreshCw className={cn("w-4 h-4", isRefreshing && "animate-spin text-blue-400")} />
          </button>
          <button 
            onClick={toggleDark}
            className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
            title="Toggle Dark Mode"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button 
            onClick={toggleFullscreen}
            className="hidden sm:block p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
            title="Toggle Fullscreen"
          >
            <Maximize className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}

const TABS = [
  { label: 'Overview', path: '/overview' },
  { label: 'Sales', path: '/sales' },
  { label: 'Customers', path: '/customers' },
  { label: 'Products', path: '/products' },
  { label: 'Profit', path: '/profit' },
  { label: 'Forecast', path: '/forecast' },
  { label: 'Reports', path: '/reports' },
  { label: 'Settings', path: '/settings' },
];

export function TopNav() {
  const [location] = useLocation();
  const currentPath = location === '/' ? '/overview' : location;

  return (
    <div className="bg-card border-b border-border px-4 flex items-center overflow-x-auto scrollbar-hide">
      <div className="flex gap-1 h-12">
        {TABS.map(tab => {
          const isActive = currentPath === tab.path;
          return (
            <Link key={tab.path} href={tab.path} className={cn(
              "px-4 h-full flex items-center text-sm font-medium whitespace-nowrap border-b-2 transition-colors",
              isActive 
                ? "border-primary text-primary" 
                : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50"
            )}>
              {tab.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <TopHeader />
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        <div className={cn(
          "w-72 flex-shrink-0 border-r border-border bg-card transition-all duration-300 ease-in-out z-40 hidden md:block overflow-y-auto",
          !sidebarOpen && "w-0 -translate-x-full border-0"
        )}>
          <Sidebar />
        </div>
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto relative bg-muted/20">
          <div className="absolute top-4 left-4 z-10 md:hidden">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 bg-card rounded-md shadow border border-border"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
