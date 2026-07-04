---
name: Sales Dashboard Import Paths
description: Correct relative import depths for the sales-dashboard artifact (src/pages/ vs src/components/*/  have different depths to shared modules)
---

# Sales Dashboard Import Paths

Files in `src/pages/` (e.g. `overview.tsx`) are ONE level below `src/`, so:
- `../store/filterStore` ✓
- `../lib/utils` ✓
- `../components/ui/KpiCard` ✓

Files in `src/components/layout|charts|tables|ui/` are TWO levels below `src/`, so:
- `../../store/filterStore` ✓
- `../../lib/utils` ✓

**Why:** The design subagent used `../../` everywhere, which is correct for components/ but wrong for pages/. This caused a series of Vite import-analysis errors that had to be fixed one by one.

**How to apply:** Any new page file added under `src/pages/` must use single-`../` paths for src-level imports. Any new component under `src/components/*/` uses double-`../../`.
