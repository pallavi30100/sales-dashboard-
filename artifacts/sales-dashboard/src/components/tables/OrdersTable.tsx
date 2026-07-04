import React, { useMemo, useState } from 'react';
import { useFilters } from '../../store/filterStore';
import { formatCurrency, cn } from '../../lib/utils';
import { Search, Download, ChevronLeft, ChevronRight } from 'lucide-react';

export function RecentOrdersTable() {
  const { filteredData } = useFilters();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const perPage = 10;

  const data = useMemo(() => {
    let result = filteredData;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(r => 
        r.orderId.toLowerCase().includes(q) || 
        r.customer.toLowerCase().includes(q) || 
        r.product.toLowerCase().includes(q)
      );
    }
    return result.slice(0, 100); // Only show top 100 latest
  }, [filteredData, search]);

  const totalPages = Math.ceil(data.length / perPage);
  const paginated = data.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="relative w-64">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search orders..." 
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-9 pr-3 py-1.5 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <button className="flex items-center gap-1 text-sm text-primary hover:underline px-3 py-1 border border-primary/20 rounded bg-primary/5">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      <div className="flex-1 overflow-auto rounded-md border border-border">
        <table className="w-full text-sm text-left">
          <thead className="text-xs uppercase bg-muted/50 text-muted-foreground sticky top-0">
            <tr>
              <th className="px-4 py-3 font-medium">Order ID</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium text-right">Amount</th>
              <th className="px-4 py-3 font-medium text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginated.length > 0 ? paginated.map(row => (
              <tr key={row.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs text-primary">{row.orderId}</td>
                <td className="px-4 py-3 whitespace-nowrap">{new Date(row.date).toLocaleDateString()}</td>
                <td className="px-4 py-3">{row.customer}</td>
                <td className="px-4 py-3">
                  <div className="font-medium truncate max-w-[150px]" title={row.product}>{row.product}</div>
                  <div className="text-xs text-muted-foreground">{row.category}</div>
                </td>
                <td className="px-4 py-3 text-right font-medium">{formatCurrency(row.sales)}</td>
                <td className="px-4 py-3 text-center">
                  <span className={cn(
                    "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                    row.status === 'Delivered' ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" :
                    row.status === 'Cancelled' ? "bg-rose-500/10 text-rose-600 dark:text-rose-400" :
                    row.status === 'Processing' ? "bg-blue-500/10 text-blue-600 dark:text-blue-400" :
                    "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                  )}>
                    {row.status}
                  </span>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">No orders found matching criteria.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
          <div>Showing {(page - 1) * perPage + 1} to {Math.min(page * perPage, data.length)} of {data.length}</div>
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1 rounded border border-border disabled:opacity-50"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 font-medium">{page} / {totalPages}</span>
            <button 
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1 rounded border border-border disabled:opacity-50"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
