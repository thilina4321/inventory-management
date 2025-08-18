import { AlertTriangle, DollarSign, Package, Users } from 'lucide-react';
import { Activity, Alert, MetricCard } from './types';

export const metrics: MetricCard[] = [
  {
    title: 'Total Products',
    value: '2,847',
    change: '+12%',
    trend: 'up',
    icon: Package,
    color: 'blue',
  },
  {
    title: 'Low Stock Items',
    value: '23',
    change: '+3',
    trend: 'up',
    icon: AlertTriangle,
    color: 'red',
  },
  {
    title: 'Total Value',
    value: '$284,750',
    change: '+8.2%',
    trend: 'up',
    icon: DollarSign,
    color: 'green',
  },
  {
    title: 'Active Suppliers',
    value: '45',
    change: '+2',
    trend: 'up',
    icon: Users,
    color: 'purple',
  },
];

export const recentActivity: Activity[] = [
  {
    id: '1',
    type: 'product_added',
    title: 'New Product Added',
    description: 'Phillips Screwdriver Set - SKU: PSS-001',
    time: '2 minutes ago',
    user: 'John Doe',
  },
  {
    id: '2',
    type: 'stock_updated',
    title: 'Stock Updated',
    description: 'Hammer 16oz - Stock increased by 50 units',
    time: '15 minutes ago',
    user: 'Jane Smith',
  },
  {
    id: '3',
    type: 'low_stock',
    title: 'Low Stock Alert',
    description: 'Drill Bits Set - Only 5 units remaining',
    time: '1 hour ago',
    user: 'System',
  },
  {
    id: '4',
    type: 'supplier_added',
    title: 'New Supplier Added',
    description: 'Hardware Plus - Contact: +1-555-0123',
    time: '3 hours ago',
    user: 'Admin',
  },
];

export const alerts: Alert[] = [
  {
    id: '1',
    type: 'low_stock',
    product: 'Phillips Screwdriver Set',
    sku: 'PSS-001',
    currentStock: 3,
    minStock: 10,
    severity: 'high',
  },
  {
    id: '2',
    type: 'out_of_stock',
    product: 'Hammer 20oz',
    sku: 'HAM-020',
    currentStock: 0,
    minStock: 15,
    severity: 'high',
  },
  {
    id: '3',
    type: 'low_stock',
    product: 'Screws Pack (100pc)',
    sku: 'SCR-100',
    currentStock: 8,
    minStock: 25,
    severity: 'medium',
  },
];
