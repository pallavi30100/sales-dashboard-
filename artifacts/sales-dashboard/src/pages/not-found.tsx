import React from 'react';
import { Card, CardContent } from '../components/ui/Card';

export default function NotFound() {
  return (
    <div className="flex items-center justify-center h-full p-4">
      <Card className="max-w-md w-full text-center py-12">
        <CardContent>
          <h1 className="text-4xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-xl font-semibold mb-2">Page Not Found</h2>
          <p className="text-muted-foreground mb-6">
            The module you are looking for does not exist or you do not have permission to view it.
          </p>
          <a href="/" className="inline-flex items-center justify-center px-4 py-2 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors">
            Return to Dashboard
          </a>
        </CardContent>
      </Card>
    </div>
  );
}
