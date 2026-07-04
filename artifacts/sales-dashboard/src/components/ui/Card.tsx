import React from 'react';
import { cn } from '../../lib/utils';

export function Card({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={cn("bg-card border border-border rounded-lg shadow-sm overflow-hidden", className)}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className, action }: { children: React.ReactNode, className?: string, action?: React.ReactNode }) {
  return (
    <div className={cn("px-5 py-4 border-b border-border flex items-center justify-between bg-card/50", className)}>
      <div className="font-semibold text-card-foreground">{children}</div>
      {action && <div>{action}</div>}
    </div>
  );
}

export function CardContent({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={cn("p-5", className)}>
      {children}
    </div>
  );
}
