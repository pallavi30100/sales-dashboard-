---
name: Dark Mode Reactivity for ECharts
description: ECharts (echarts-for-react) theme prop won't update unless the component re-renders; need a reactive hook, not a static classList read
---

# Dark Mode Reactivity for ECharts

## Rule
Always consume dark mode state via `useDarkMode()` hook (at `src/hooks/use-dark-mode.ts`), never read `document.documentElement.classList.contains('dark')` directly at render time.

## Why
`echarts-for-react` theme is set as a prop. If the value is computed once at render, toggling dark mode on the `<html>` element doesn't cause the chart component to re-render, so the chart stays stuck on the old theme. The `useDarkMode` hook uses a MutationObserver on `document.documentElement` to trigger a re-render whenever the `class` attribute changes.

## How to apply
In any new chart component:
```ts
import { useDarkMode } from '../../hooks/use-dark-mode';
// inside component:
const isDark = useDarkMode();
// on ReactECharts:
<ReactECharts theme={isDark ? 'dark' : undefined} ... />
```
Pass `undefined` (not `'light'`) for light mode — ECharts default styling handles it correctly.
