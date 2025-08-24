// pages/suppliers/index.tsx
import React, { useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Search,
  Filter,
  Grid3X3,
  List,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Phone,
  Mail,
  MapPin,
  Building,
  Star,
  Package,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ExternalLink,
  Download,
  Upload,
  Users,
  DollarSign,
  Calendar,
  Truck,
} from 'lucide-react';
import { StatsCard } from '@/components/suppliers/stats-cards';

interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  website?: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  rating: number;
  status: 'active' | 'inactive' | 'pending';
  paymentTerms: string;
  leadTime: number; // in days
  totalProducts: number;
  totalOrders: number;
  totalValue: number;
  lastOrderDate: string;
  createdAt: string;
  tags: string[];
  notes?: string;
}

interface SupplierStats {
  totalSuppliers: number;
  activeSuppliers: number;
  pendingSuppliers: number;
  totalProductsSupplied: number;
  averageRating: number;
  averageLeadTime: number;
}

interface FilterState {
  status: string;
  rating: string;
  location: string;
  paymentTerms: string;
}

export default function SuppliersMainPage(): React.ReactElement {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [selectedSuppliers, setSelectedSuppliers] = useState<string[]>([]);
  const [filters, setFilters] = useState<FilterState>({
    status: '',
    rating: '',
    location: '',
    paymentTerms: '',
  });

  // Mock data - in real app, this would come from API
  const stats: SupplierStats = {
    totalSuppliers: 45,
    activeSuppliers: 42,
    pendingSuppliers: 3,
    totalProductsSupplied: 847,
    averageRating: 4.2,
    averageLeadTime: 7,
  };

  const suppliers: Supplier[] = [
    {
      id: '1',
      name: 'Hardware Plus Inc.',
      contactPerson: 'Mike Johnson',
      email: 'mike@hardwareplus.com',
      phone: '+1 (555) 123-4567',
      website: 'https://hardwareplus.com',
      address: {
        street: '123 Industrial Way',
        city: 'Chicago',
        state: 'IL',
        zipCode: '60601',
        country: 'USA',
      },
      rating: 4.8,
      status: 'active',
      paymentTerms: 'NET30',
      leadTime: 5,
      totalProducts: 156,
      totalOrders: 28,
      totalValue: 45780.5,
      lastOrderDate: '2024-01-15T10:30:00Z',
      createdAt: '2023-06-15T00:00:00Z',
      tags: ['tools', 'hardware', 'reliable', 'bulk-supplier'],
      notes:
        'Primary supplier for hand tools. Excellent service and competitive pricing.',
    },
    {
      id: '2',
      name: 'Tools Direct LLC',
      contactPerson: 'Sarah Williams',
      email: 'sarah@toolsdirect.com',
      phone: '+1 (555) 234-5678',
      website: 'https://toolsdirect.com',
      address: {
        street: '456 Commerce St',
        city: 'Detroit',
        state: 'MI',
        zipCode: '48201',
        country: 'USA',
      },
      rating: 4.5,
      status: 'active',
      paymentTerms: 'NET15',
      leadTime: 3,
      totalProducts: 89,
      totalOrders: 15,
      totalValue: 23450.75,
      lastOrderDate: '2024-01-12T14:20:00Z',
      createdAt: '2023-08-20T00:00:00Z',
      tags: ['power-tools', 'fast-delivery', 'premium'],
      notes: 'Specializes in power tools. Fast shipping but higher prices.',
    },
    {
      id: '3',
      name: 'Industrial Supply Co.',
      contactPerson: 'Robert Chen',
      email: 'robert@industrialsupply.com',
      phone: '+1 (555) 345-6789',
      address: {
        street: '789 Factory Road',
        city: 'Houston',
        state: 'TX',
        zipCode: '77001',
        country: 'USA',
      },
      rating: 4.2,
      status: 'active',
      paymentTerms: 'NET45',
      leadTime: 10,
      totalProducts: 234,
      totalOrders: 42,
      totalValue: 67890.25,
      lastOrderDate: '2024-01-10T09:15:00Z',
      createdAt: '2023-03-10T00:00:00Z',
      tags: ['industrial', 'bulk', 'machinery'],
      notes:
        'Large industrial supplier. Best for bulk orders but longer lead times.',
    },
    {
      id: '4',
      name: 'FastCo Hardware',
      contactPerson: 'Emily Davis',
      email: 'emily@fastco.com',
      phone: '+1 (555) 456-7890',
      website: 'https://fastco.com',
      address: {
        street: '321 Speed Lane',
        city: 'Phoenix',
        state: 'AZ',
        zipCode: '85001',
        country: 'USA',
      },
      rating: 3.9,
      status: 'active',
      paymentTerms: 'NET30',
      leadTime: 2,
      totalProducts: 67,
      totalOrders: 12,
      totalValue: 18650.0,
      lastOrderDate: '2024-01-08T16:45:00Z',
      createdAt: '2023-11-05T00:00:00Z',
      tags: ['fasteners', 'quick-delivery', 'small-orders'],
      notes:
        'Great for urgent orders. Specializes in fasteners and small hardware.',
    },
    {
      id: '5',
      name: 'Pro Tools Ltd.',
      contactPerson: 'James Wilson',
      email: 'james@protools.com',
      phone: '+1 (555) 567-8901',
      address: {
        street: '654 Professional Ave',
        city: 'Seattle',
        state: 'WA',
        zipCode: '98101',
        country: 'USA',
      },
      rating: 4.6,
      status: 'active',
      paymentTerms: 'NET30',
      leadTime: 7,
      totalProducts: 112,
      totalOrders: 22,
      totalValue: 34520.8,
      lastOrderDate: '2024-01-14T11:30:00Z',
      createdAt: '2023-09-18T00:00:00Z',
      tags: ['professional', 'quality', 'tools'],
      notes:
        'High-quality professional tools. Premium pricing but excellent quality.',
    },
    {
      id: '6',
      name: 'Budget Hardware Depot',
      contactPerson: 'Lisa Martinez',
      email: 'lisa@budgethardware.com',
      phone: '+1 (555) 678-9012',
      address: {
        street: '987 Economy St',
        city: 'Tampa',
        state: 'FL',
        zipCode: '33601',
        country: 'USA',
      },
      rating: 3.5,
      status: 'inactive',
      paymentTerms: 'COD',
      leadTime: 14,
      totalProducts: 45,
      totalOrders: 8,
      totalValue: 9875.25,
      lastOrderDate: '2023-12-20T13:10:00Z',
      createdAt: '2023-05-12T00:00:00Z',
      tags: ['budget', 'basic-tools', 'cash-only'],
      notes:
        'Currently inactive due to quality issues. May reactivate after improvements.',
    },
    {
      id: '7',
      name: 'Premium Supplies Inc.',
      contactPerson: 'David Brown',
      email: 'david@premiumsupplies.com',
      phone: '+1 (555) 789-0123',
      website: 'https://premiumsupplies.com',
      address: {
        street: '147 Luxury Blvd',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90001',
        country: 'USA',
      },
      rating: 4.9,
      status: 'pending',
      paymentTerms: 'NET15',
      leadTime: 4,
      totalProducts: 0,
      totalOrders: 0,
      totalValue: 0,
      lastOrderDate: '',
      createdAt: '2024-01-16T09:00:00Z',
      tags: ['premium', 'new-supplier', 'evaluation'],
      notes:
        'New supplier under evaluation. High-end premium tools and equipment.',
    },
  ];

  const getStatusColor = (status: Supplier['status']) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Supplier['status']) => {
    switch (status) {
      case 'active':
        return CheckCircle;
      case 'inactive':
        return XCircle;
      case 'pending':
        return Clock;
      default:
        return AlertTriangle;
    }
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? 'text-yellow-400 fill-current'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  const filteredSuppliers = suppliers.filter((supplier) => {
    const matchesSearch =
      supplier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      supplier.contactPerson
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      supplier.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      supplier.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesStatus = !filters.status || supplier.status === filters.status;
    const matchesRating =
      !filters.rating || supplier.rating >= parseFloat(filters.rating);
    const matchesLocation =
      !filters.location || supplier.address.state === filters.location;
    const matchesPaymentTerms =
      !filters.paymentTerms || supplier.paymentTerms === filters.paymentTerms;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesRating &&
      matchesLocation &&
      matchesPaymentTerms
    );
  });

  const handleSelectSupplier = (supplierId: string) => {
    setSelectedSuppliers((prev) =>
      prev.includes(supplierId)
        ? prev.filter((id) => id !== supplierId)
        : [...prev, supplierId]
    );
  };

  const handleSelectAll = () => {
    setSelectedSuppliers(
      selectedSuppliers.length === filteredSuppliers.length
        ? []
        : filteredSuppliers.map((s) => s.id)
    );
  };

  const SupplierCard = ({ supplier }: { supplier: Supplier }) => {
    const StatusIcon = getStatusIcon(supplier.status);

    return (
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Building className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{supplier.name}</h3>
                <p className="text-sm text-gray-500">
                  {supplier.contactPerson}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                  supplier.status
                )}`}
              >
                {supplier.status}
              </span>
              <button className="p-1 hover:bg-gray-100 rounded">
                <MoreVertical className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Mail className="w-4 h-4" />
              <span>{supplier.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Phone className="w-4 h-4" />
              <span>{supplier.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>
                {supplier.address.city}, {supplier.address.state}
              </span>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              {getRatingStars(supplier.rating)}
            </div>
            <span className="text-sm font-medium text-gray-700">
              {supplier.rating}
            </span>
            <span className="text-sm text-gray-500">
              ({supplier.totalOrders} orders)
            </span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-4 text-center">
            <div>
              <div className="text-lg font-semibold text-gray-900">
                {supplier.totalProducts}
              </div>
              <div className="text-xs text-gray-500">Products</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-gray-900">
                {supplier.leadTime}d
              </div>
              <div className="text-xs text-gray-500">Lead Time</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-gray-900">
                ${(supplier.totalValue / 1000).toFixed(0)}k
              </div>
              <div className="text-xs text-gray-500">Total Value</div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-4">
            {supplier.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
              >
                {tag}
              </span>
            ))}
            {supplier.tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                +{supplier.tags.length - 3}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Link
              href={`/suppliers/${supplier.id}`}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 px-3 rounded-lg text-center transition-colors"
            >
              View Details
            </Link>
            <Link
              href={`/suppliers/${supplier.id}/edit`}
              className="p-2 border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <Edit className="w-4 h-4 text-gray-600" />
            </Link>
            <Link
              href={`/suppliers/${supplier.id}/orders`}
              className="p-2 border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <Package className="w-4 h-4 text-gray-600" />
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const SupplierRow = ({ supplier }: { supplier: Supplier }) => {
    const StatusIcon = getStatusIcon(supplier.status);

    return (
      <tr className="hover:bg-gray-50">
        <td className="px-4 py-3">
          <input
            type="checkbox"
            checked={selectedSuppliers.includes(supplier.id)}
            onChange={() => handleSelectSupplier(supplier.id)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
        </td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Building className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="font-medium text-gray-900">{supplier.name}</div>
              <div className="text-sm text-gray-500">
                {supplier.contactPerson}
              </div>
            </div>
          </div>
        </td>
        <td className="px-4 py-3">
          <div className="text-sm text-gray-700">{supplier.email}</div>
          <div className="text-sm text-gray-500">{supplier.phone}</div>
        </td>
        <td className="px-4 py-3 text-sm text-gray-700">
          {supplier.address.city}, {supplier.address.state}
        </td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-1">
            {getRatingStars(supplier.rating)}
            <span className="text-sm text-gray-700 ml-1">
              {supplier.rating}
            </span>
          </div>
        </td>
        <td className="px-4 py-3 text-sm text-gray-700">
          {supplier.totalProducts}
        </td>
        <td className="px-4 py-3 text-sm text-gray-700">
          ${supplier.totalValue.toLocaleString()}
        </td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-2">
            <StatusIcon
              className={`w-4 h-4 ${
                supplier.status === 'active'
                  ? 'text-green-500'
                  : supplier.status === 'inactive'
                  ? 'text-red-500'
                  : 'text-yellow-500'
              }`}
            />
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                supplier.status
              )}`}
            >
              {supplier.status}
            </span>
          </div>
        </td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-1">
            <Link
              href={`/suppliers/${supplier.id}`}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
              title="View Details"
            >
              <Eye className="w-4 h-4 text-gray-600" />
            </Link>
            <Link
              href={`/suppliers/${supplier.id}/edit`}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
              title="Edit Supplier"
            >
              <Edit className="w-4 h-4 text-gray-600" />
            </Link>
            <Link
              href={`/suppliers/${supplier.id}/orders`}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
              title="View Orders"
            >
              <Package className="w-4 h-4 text-gray-600" />
            </Link>
            <button
              className="p-1 hover:bg-gray-100 rounded transition-colors"
              title="Delete Supplier"
            >
              <Trash2 className="w-4 h-4 text-red-600" />
            </button>
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Suppliers</h1>
          <p className="text-gray-600 mt-1">
            Manage your supplier relationships
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Upload className="w-4 h-4" />
            Import
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
          <Link
            href="/suppliers/new"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Supplier
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <StatsCard
          IconName={Users}
          statsName="Total Active"
          statsValue={stats.totalSuppliers}
        />

        <StatsCard
          IconName={CheckCircle}
          statsName="Active"
          statsValue={stats.activeSuppliers}
        />

        <StatsCard
          IconName={Clock}
          statsName="Pending"
          statsValue={stats.pendingSuppliers}
        />

        <StatsCard
          IconName={Package}
          statsName="Products"
          statsValue={stats.totalProductsSupplied}
        />

        <StatsCard
          IconName={Star}
          statsName="Avg Rating"
          statsValue={stats.averageRating}
        />

        <StatsCard
          IconName={Star}
          statsName="Avg Lead Time"
          statsValue={stats.averageLeadTime}
        />
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search suppliers, contacts, emails..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-blue-100 text-blue-600'
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-blue-100 text-blue-600'
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors ${
              showFilters
                ? 'bg-blue-50 border-blue-200 text-blue-700'
                : 'border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={filters.status}
                  onChange={(e) =>
                    setFilters({ ...filters, status: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Rating
                </label>
                <select
                  value={filters.rating}
                  onChange={(e) =>
                    setFilters({ ...filters, rating: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All Ratings</option>
                  <option value="4.5">4.5+ Stars</option>
                  <option value="4.0">4.0+ Stars</option>
                  <option value="3.5">3.5+ Stars</option>
                  <option value="3.0">3.0+ Stars</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location
                </label>
                <select
                  value={filters.location}
                  onChange={(e) =>
                    setFilters({ ...filters, location: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All Locations</option>
                  <option value="CA">California</option>
                  <option value="TX">Texas</option>
                  <option value="NY">New York</option>
                  <option value="FL">Florida</option>
                  <option value="IL">Illinois</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Terms
                </label>
                <select
                  value={filters.paymentTerms}
                  onChange={(e) =>
                    setFilters({ ...filters, paymentTerms: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All Payment Terms</option>
                  <option value="NET15">NET 15</option>
                  <option value="NET30">NET 30</option>
                  <option value="NET45">NET 45</option>
                  <option value="COD">Cash on Delivery</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Showing {filteredSuppliers.length} of {suppliers.length} suppliers
          {selectedSuppliers.length > 0 && (
            <span className="ml-2">• {selectedSuppliers.length} selected</span>
          )}
        </div>

        {selectedSuppliers.length > 0 && (
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 transition-colors">
              Bulk Edit
            </button>
            <button className="px-3 py-1 text-sm border border-red-300 text-red-600 rounded hover:bg-red-50 transition-colors">
              Delete Selected
            </button>
          </div>
        )}
      </div>

      {/* Suppliers Display */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSuppliers.map((supplier) => (
            <SupplierCard key={supplier.id} supplier={supplier} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={
                      selectedSuppliers.length === filteredSuppliers.length &&
                      filteredSuppliers.length > 0
                    }
                    onChange={handleSelectAll}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Supplier
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Contact
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Location
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Rating
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Products
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Total Value
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredSuppliers.map((supplier) => (
                <SupplierRow key={supplier.id} supplier={supplier} />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Empty State */}
      {filteredSuppliers.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <Building className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No suppliers found
          </h3>
          <p className="text-gray-600 mb-4">
            {searchQuery || Object.values(filters).some((f) => f)
              ? 'Try adjusting your search or filters'
              : 'Get started by adding your first supplier'}
          </p>
          {!searchQuery && !Object.values(filters).some((f) => f) && (
            <Link
              href="/suppliers/new"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Your First Supplier
            </Link>
          )}
        </div>
      )}

      {/* Quick Actions Panel */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/suppliers/performance"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Performance Report</p>
              <p className="text-sm text-gray-500">View supplier metrics</p>
            </div>
          </Link>

          <Link
            href="/purchase-orders/new"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-blue-100 rounded-lg">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Create Purchase Order</p>
              <p className="text-sm text-gray-500">Order from suppliers</p>
            </div>
          </Link>

          <Link
            href="/suppliers/comparison"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-purple-100 rounded-lg">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Compare Suppliers</p>
              <p className="text-sm text-gray-500">Side-by-side analysis</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
