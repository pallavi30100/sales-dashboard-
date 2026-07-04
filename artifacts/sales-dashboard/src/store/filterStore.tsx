import React, { createContext, useReducer, useContext, useMemo, ReactNode } from 'react';
import { SalesRecord, mockData } from '../data/sampleData';

export interface FilterState {
  selectedYears: number[];
  selectedMonths: number[];
  selectedRegion: string;
  selectedCountry: string;
  selectedState: string;
  selectedCity: string;
  selectedChannel: string;
  selectedPaymentMode: string;
  selectedCategory: string;
  selectedProduct: string;
  selectedSegment: string;
  selectedSalesRep: string;
  selectedPriority: string;
  crossFilter: { type: string; value: string } | null;
  searchQuery: string;
}

const initialState: FilterState = {
  selectedYears: [2023, 2024],
  selectedMonths: [],
  selectedRegion: 'All',
  selectedCountry: 'All',
  selectedState: 'All',
  selectedCity: 'All',
  selectedChannel: 'All',
  selectedPaymentMode: 'All',
  selectedCategory: 'All',
  selectedProduct: 'All',
  selectedSegment: 'All',
  selectedSalesRep: 'All',
  selectedPriority: 'All',
  crossFilter: null,
  searchQuery: ''
};

type FilterAction =
  | { type: 'SET_YEARS'; payload: number[] }
  | { type: 'SET_MONTHS'; payload: number[] }
  | { type: 'SET_REGION'; payload: string }
  | { type: 'SET_COUNTRY'; payload: string }
  | { type: 'SET_STATE'; payload: string }
  | { type: 'SET_CITY'; payload: string }
  | { type: 'SET_CHANNEL'; payload: string }
  | { type: 'SET_PAYMENT_MODE'; payload: string }
  | { type: 'SET_CATEGORY'; payload: string }
  | { type: 'SET_PRODUCT'; payload: string }
  | { type: 'SET_SEGMENT'; payload: string }
  | { type: 'SET_SALES_REP'; payload: string }
  | { type: 'SET_PRIORITY'; payload: string }
  | { type: 'SET_CROSS_FILTER'; payload: { type: string; value: string } | null }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'RESET_FILTERS' };

function filterReducer(state: FilterState, action: FilterAction): FilterState {
  switch (action.type) {
    case 'SET_YEARS': return { ...state, selectedYears: action.payload };
    case 'SET_MONTHS': return { ...state, selectedMonths: action.payload };
    case 'SET_REGION': return { ...state, selectedRegion: action.payload, selectedCountry: 'All', selectedState: 'All', selectedCity: 'All' };
    case 'SET_COUNTRY': return { ...state, selectedCountry: action.payload, selectedState: 'All', selectedCity: 'All' };
    case 'SET_STATE': return { ...state, selectedState: action.payload, selectedCity: 'All' };
    case 'SET_CITY': return { ...state, selectedCity: action.payload };
    case 'SET_CHANNEL': return { ...state, selectedChannel: action.payload };
    case 'SET_PAYMENT_MODE': return { ...state, selectedPaymentMode: action.payload };
    case 'SET_CATEGORY': return { ...state, selectedCategory: action.payload, selectedProduct: 'All' };
    case 'SET_PRODUCT': return { ...state, selectedProduct: action.payload };
    case 'SET_SEGMENT': return { ...state, selectedSegment: action.payload };
    case 'SET_SALES_REP': return { ...state, selectedSalesRep: action.payload };
    case 'SET_PRIORITY': return { ...state, selectedPriority: action.payload };
    case 'SET_CROSS_FILTER': return { ...state, crossFilter: action.payload };
    case 'SET_SEARCH_QUERY': return { ...state, searchQuery: action.payload };
    case 'RESET_FILTERS': return { ...initialState };
    default: return state;
  }
}

interface FilterContextProps {
  state: FilterState;
  dispatch: React.Dispatch<FilterAction>;
  filteredData: SalesRecord[];
}

const FilterContext = createContext<FilterContextProps | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(filterReducer, initialState);

  const filteredData = useMemo(() => {
    return mockData.filter(record => {
      // Basic Filters
      if (state.selectedYears.length > 0 && !state.selectedYears.includes(record.year)) return false;
      if (state.selectedMonths.length > 0 && !state.selectedMonths.includes(record.month)) return false;
      
      if (state.selectedRegion !== 'All' && record.region !== state.selectedRegion) return false;
      if (state.selectedCountry !== 'All' && record.country !== state.selectedCountry) return false;
      if (state.selectedState !== 'All' && record.state !== state.selectedState) return false;
      if (state.selectedCity !== 'All' && record.city !== state.selectedCity) return false;
      
      if (state.selectedChannel !== 'All' && record.channel !== state.selectedChannel) return false;
      if (state.selectedPaymentMode !== 'All' && record.paymentMode !== state.selectedPaymentMode) return false;
      if (state.selectedCategory !== 'All' && record.category !== state.selectedCategory) return false;
      if (state.selectedProduct !== 'All' && record.product !== state.selectedProduct) return false;
      if (state.selectedSegment !== 'All' && record.segment !== state.selectedSegment) return false;
      if (state.selectedSalesRep !== 'All' && record.salesRep !== state.selectedSalesRep) return false;
      if (state.selectedPriority !== 'All' && record.priority !== state.selectedPriority) return false;

      // Cross Filter
      if (state.crossFilter) {
        const { type, value } = state.crossFilter;
        if (type === 'month' && record.month.toString() !== value) return false;
        if (type === 'category' && record.category !== value) return false;
        if (type === 'paymentMode' && record.paymentMode !== value) return false;
        if (type === 'channel' && record.channel !== value) return false;
        if (type === 'customer' && record.customer !== value) return false;
        if (type === 'brand' && record.brand !== value) return false;
      }

      // Search Query
      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        if (
          !record.orderId.toLowerCase().includes(query) &&
          !record.customer.toLowerCase().includes(query) &&
          !record.product.toLowerCase().includes(query) &&
          !record.region.toLowerCase().includes(query)
        ) {
          return false;
        }
      }

      return true;
    });
  }, [state]);

  return (
    <FilterContext.Provider value={{ state, dispatch, filteredData }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilters() {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  return context;
}
