import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number): string {
  if (value >= 1000000) {
    return '$' + (value / 1000000).toFixed(1) + 'M';
  }
  if (value >= 1000) {
    return '$' + (value / 1000).toFixed(1) + 'K';
  }
  return '$' + value.toFixed(0);
}

export function formatNumber(value: number): string {
  if (value >= 1000000) {
    return (value / 1000000).toFixed(1) + 'M';
  }
  if (value >= 1000) {
    return (value / 1000).toFixed(1) + 'K';
  }
  return value.toLocaleString();
}

export function formatPercent(value: number): string {
  return (value * 100).toFixed(1) + '%';
}

export function generateColors(count: number): string[] {
  const baseColors = [
    '#1e40af', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe',
    '#0369a1', '#0284c7', '#0ea5e9', '#38bdf8', '#7dd3fc',
    '#0f766e', '#0d9488', '#14b8a6', '#2dd4bf', '#5eead4',
    '#4338ca', '#4f46e5', '#6366f1', '#818cf8', '#a5b4fc'
  ];
  return Array.from({ length: count }, (_, i) => baseColors[i % baseColors.length]);
}
