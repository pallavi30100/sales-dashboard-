# Sales Analytics Dashboard

A professional, enterprise-grade interactive Sales Analytics Dashboard built with React + TypeScript + Vite. Features Power BI-style KPI cards, ECharts visualizations, cross-filtering, dark mode, and 10,000+ generated sales records.

## Run & Operate

- `pnpm --filter @workspace/sales-dashboard run dev` — run the dashboard (preview at `/`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 18 + Vite 7, Tailwind CSS v4
- Charts: Apache ECharts (echarts-for-react)
- Animations: Framer Motion
- Icons: Lucide React
- State: React Context + useReducer (no Zustand)
- Data: All generated client-side in `src/data/sampleData.ts` (10,000 records)

## Where things live

- `artifacts/sales-dashboard/src/data/sampleData.ts` — sample data generator (10,000 records, 5 years, 8 categories, 200 customers)
- `artifacts/sales-dashboard/src/store/filterStore.tsx` — global filter context + cross-filtering logic
- `artifacts/sales-dashboard/src/components/layout/Shell.tsx` — app shell (TopHeader, TopNav, Sidebar)
- `artifacts/sales-dashboard/src/components/charts/` — ECharts chart components
- `artifacts/sales-dashboard/src/components/ui/KpiCard.tsx` — animated KPI card component
- `artifacts/sales-dashboard/src/pages/overview.tsx` — main overview page
- `artifacts/sales-dashboard/src/hooks/use-dark-mode.ts` — reactive dark mode hook using MutationObserver

## Architecture decisions

- **Frontend-only**: All data is generated in the browser. No backend calls needed.
- **Cross-filtering**: Clicking chart elements dispatches filter actions through the global FilterContext. All KPI cards and charts re-compute via `useMemo` on `filteredData`.
- **Dark mode**: MutationObserver on `document.documentElement` classlist ensures chart themes update reactively when toggled.
- **ECharts over Recharts**: Chosen for richer chart types (donut, treemap, waterfall support).

## Product

Sales Analytics Dashboard for a fictional company with:
- 14 animated KPI cards (Total Sales, Profit, Orders, Margin, etc.)
- Interactive combo chart (Sales + Profit trend)
- Sales by Category horizontal bar chart (click to cross-filter)
- Payment Mode donut chart (click to cross-filter)
- Recent Orders table with search, sort, pagination
- Top Products leaderboard
- Sidebar filters: Year, Month, Region, Category, Channel, Segment
- Dark/Light mode toggle
- Navigation tabs: Overview, Sales, Customers, Products, Profit, Forecast, Reports, Settings

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- The `pnpm-workspace.yaml` catalog pins key dependencies. Add new packages with `pnpm add` inside the artifact directory.
- Dark mode: charts use `useDarkMode()` hook (MutationObserver pattern). Do NOT read `document.documentElement.classList` directly at render time.
- All data is seeded with a fixed random pattern on app load (non-deterministic). Reload refreshes data.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
