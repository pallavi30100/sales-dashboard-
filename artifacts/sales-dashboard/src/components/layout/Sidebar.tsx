import React from 'react';
import { useFilters } from '../../store/filterStore';
import { Filter, X, ChevronDown, Check } from 'lucide-react';
import { cn } from '../../lib/utils';

export function Sidebar() {
  const { state, dispatch } = useFilters();

  const handleYearToggle = (year: number) => {
    const newYears = state.selectedYears.includes(year)
      ? state.selectedYears.filter(y => y !== year)
      : [...state.selectedYears, year];
    dispatch({ type: 'SET_YEARS', payload: newYears });
  };

  const handleMonthToggle = (month: number) => {
    const newMonths = state.selectedMonths.includes(month)
      ? state.selectedMonths.filter(m => m !== month)
      : [...state.selectedMonths, month];
    dispatch({ type: 'SET_MONTHS', payload: newMonths });
  };

  const activeFiltersCount = 
    (state.selectedYears.length > 0 ? 1 : 0) +
    (state.selectedMonths.length > 0 ? 1 : 0) +
    (state.selectedRegion !== 'All' ? 1 : 0) +
    (state.selectedCategory !== 'All' ? 1 : 0) +
    (state.selectedChannel !== 'All' ? 1 : 0) +
    (state.selectedSegment !== 'All' ? 1 : 0) +
    (state.crossFilter !== null ? 1 : 0);

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-border flex items-center justify-between sticky top-0 bg-card z-10">
        <div className="flex items-center gap-2 font-semibold text-foreground">
          <Filter className="w-4 h-4" />
          <h2>Filters</h2>
          {activeFiltersCount > 0 && (
            <span className="bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {activeFiltersCount}
            </span>
          )}
        </div>
        {activeFiltersCount > 0 && (
          <button 
            onClick={() => dispatch({ type: 'RESET_FILTERS' })}
            className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center"
          >
            Reset All
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        
        {/* Cross Filter Active Badge */}
        {state.crossFilter && (
          <div className="bg-primary/10 border border-primary/20 rounded-md p-3 flex items-start justify-between">
            <div>
              <p className="text-xs text-primary font-medium uppercase tracking-wider mb-1">Active Selection</p>
              <p className="text-sm text-foreground font-semibold">
                {state.crossFilter.type}: {state.crossFilter.value}
              </p>
            </div>
            <button 
              onClick={() => dispatch({ type: 'SET_CROSS_FILTER', payload: null })}
              className="p-1 hover:bg-primary/20 rounded-full text-primary"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* YEAR FILTER */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground">Year</h3>
          <div className="grid grid-cols-3 gap-2">
            {[2021, 2022, 2023, 2024, 2025].map(year => {
              const active = state.selectedYears.includes(year);
              return (
                <button
                  key={year}
                  onClick={() => handleYearToggle(year)}
                  className={cn(
                    "py-1.5 px-2 text-sm rounded-md border transition-all text-center",
                    active 
                      ? "bg-primary border-primary text-primary-foreground shadow-sm font-medium" 
                      : "bg-transparent border-border text-foreground hover:border-primary/50"
                  )}
                >
                  {year}
                </button>
              );
            })}
          </div>
        </div>

        {/* MONTH FILTER */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-muted-foreground">Month</h3>
            <button 
              onClick={() => dispatch({ type: 'SET_MONTHS', payload: [] })}
              className="text-xs text-blue-500 hover:underline"
            >
              Clear
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((mon, i) => {
              const active = state.selectedMonths.includes(i + 1);
              return (
                <button
                  key={mon}
                  onClick={() => handleMonthToggle(i + 1)}
                  className={cn(
                    "py-1 px-1 text-xs rounded border transition-all text-center",
                    active 
                      ? "bg-primary border-primary text-primary-foreground font-medium" 
                      : "bg-transparent border-border text-foreground hover:border-primary/50"
                  )}
                >
                  {mon}
                </button>
              );
            })}
          </div>
        </div>

        {/* DROPDOWN FILTERS */}
        <FilterSelect 
          label="Region" 
          value={state.selectedRegion} 
          options={['All', 'North', 'South', 'East', 'West', 'Central', 'International']}
          onChange={(v) => dispatch({ type: 'SET_REGION', payload: v })}
        />

        <FilterSelect 
          label="Category" 
          value={state.selectedCategory} 
          options={['All', 'Furniture', 'Office Supplies', 'Technology', 'Electronics', 'Fashion', 'Home Decor', 'Sports', 'Automotive']}
          onChange={(v) => dispatch({ type: 'SET_CATEGORY', payload: v })}
        />

        <FilterSelect 
          label="Channel" 
          value={state.selectedChannel} 
          options={['All', 'Online', 'Offline', 'Retail', 'Wholesale', 'Distributor', 'Marketplace']}
          onChange={(v) => dispatch({ type: 'SET_CHANNEL', payload: v })}
        />

        <FilterSelect 
          label="Customer Segment" 
          value={state.selectedSegment} 
          options={['All', 'Consumer', 'Corporate', 'Small Business', 'Enterprise', 'Government']}
          onChange={(v) => dispatch({ type: 'SET_SEGMENT', payload: v })}
        />

      </div>
    </div>
  );
}

function FilterSelect({ label, value, options, onChange }: { label: string, value: string, options: string[], onChange: (val: string) => void }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-muted-foreground">{label}</label>
      <select 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-background border border-input rounded-md py-2 px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none cursor-pointer"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.5rem center', backgroundSize: '1.2em' }}
      >
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    </div>
  );
}
