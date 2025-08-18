export interface MetricCard {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

export interface Activity {
  id: string;
  type: 'product_added' | 'stock_updated' | 'low_stock' | 'supplier_added';
  title: string;
  description: string;
  time: string;
  user: string;
}

export interface Alert {
  id: string;
  type: 'low_stock' | 'out_of_stock' | 'reorder';
  product: string;
  sku: string;
  currentStock: number;
  minStock: number;
  severity: 'high' | 'medium' | 'low';
}
