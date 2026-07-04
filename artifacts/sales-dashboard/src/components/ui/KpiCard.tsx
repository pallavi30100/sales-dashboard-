import React, { useEffect, useState, useRef } from 'react';
import { cn } from '../../lib/utils';
import { ArrowDownIcon, ArrowUpIcon } from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: number;
  formatFn: (val: number) => string;
  icon: React.ElementType;
  trend?: number;
  trendLabel?: string;
  className?: string;
  sparklineData?: number[];
}

export function KpiCard({ title, value, formatFn, icon: Icon, trend, trendLabel, className, sparklineData }: KpiCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const valueRef = useRef(value);

  // Simple CountUp effect
  useEffect(() => {
    let start = valueRef.current;
    const end = value;
    if (start === end) {
      setDisplayValue(end);
      return;
    }
    
    const duration = 500;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (easeOutQuad)
      const easeProgress = progress * (2 - progress);
      
      const currentVal = start + (end - start) * easeProgress;
      setDisplayValue(currentVal);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(end);
        valueRef.current = end;
      }
    };

    requestAnimationFrame(animate);
  }, [value]);

  return (
    <div className={cn("bg-card text-card-foreground rounded-lg border border-border p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between hover-elevate", className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="text-2xl font-bold mt-1 text-foreground">
            {formatFn(displayValue)}
          </h3>
        </div>
        <div className="p-2 bg-primary/10 rounded-md">
          <Icon className="w-5 h-5 text-primary" />
        </div>
      </div>
      
      <div className="mt-4 flex items-center justify-between text-sm">
        {trend !== undefined && (
          <div className="flex items-center gap-1">
            <span className={cn(
              "flex items-center font-medium",
              trend >= 0 ? "text-emerald-500" : "text-rose-500"
            )}>
              {trend >= 0 ? <ArrowUpIcon className="w-3 h-3 mr-1" /> : <ArrowDownIcon className="w-3 h-3 mr-1" />}
              {Math.abs(trend).toFixed(1)}%
            </span>
            {trendLabel && <span className="text-muted-foreground ml-1">{trendLabel}</span>}
          </div>
        )}
        
        {sparklineData && sparklineData.length > 0 && (
          <div className="h-8 w-20 ml-auto flex items-end justify-between gap-[2px]">
            {sparklineData.map((val, i) => {
              const max = Math.max(...sparklineData, 1);
              const height = Math.max((val / max) * 100, 10); // at least 10%
              return (
                <div 
                  key={i} 
                  className={cn(
                    "w-full rounded-t-sm opacity-80",
                    trend !== undefined ? (trend >= 0 ? "bg-emerald-500" : "bg-rose-500") : "bg-primary"
                  )}
                  style={{ height: `${height}%` }}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
