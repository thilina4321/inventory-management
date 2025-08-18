// pages/products/index.tsx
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
  Package,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ArrowUpDown,
  Download,
  Upload,
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  brand: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  status: 'active' | 'inactive' | 'discontinued';
  image: string;
  lastUpdated: string;
}

interface FilterState {
  category: string;
  status: string;
  stock: string;
  priceRange: string;
}

export default function ProductsListingPage(): React.ReactElement {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [filters, setFilters] = useState<FilterState>({
    category: '',
    status: '',
    stock: '',
    priceRange: '',
  });

  // Mock data - in real app, this would come from API
  const products: Product[] = [
    {
      id: '1',
      name: 'Phillips Screwdriver Set',
      sku: 'PSS-001',
      category: 'Hand Tools',
      brand: 'Stanley',
      price: 24.99,
      cost: 15.0,
      stock: 45,
      minStock: 10,
      status: 'active',
      image: '/api/placeholder/200/200',
      lastUpdated: '2024-01-15',
    },
    {
      id: '2',
      name: 'Cordless Drill 20V',
      sku: 'CDR-020',
      category: 'Power Tools',
      brand: 'DeWalt',
      price: 189.99,
      cost: 120.0,
      stock: 8,
      minStock: 5,
      status: 'active',
      image: '/api/placeholder/200/200',
      lastUpdated: '2024-01-14',
    },
    {
      id: '3',
      name: 'Hammer 16oz',
      sku: 'HAM-016',
      category: 'Hand Tools',
      brand: 'Estwing',
      price: 32.5,
      cost: 18.0,
      stock: 0,
      minStock: 15,
      status: 'active',
      image: '/api/placeholder/200/200',
      lastUpdated: '2024-01-13',
    },
    {
      id: '4',
      name: 'Safety Glasses',
      sku: 'SAF-001',
      category: 'Safety Equipment',
      brand: '3M',
      price: 12.99,
      cost: 7.5,
      stock: 120,
      minStock: 25,
      status: 'active',
      image: '/api/placeholder/200/200',
      lastUpdated: '2024-01-12',
    },
    {
      id: '5',
      name: 'Wrench Set Metric',
      sku: 'WRS-MET',
      category: 'Hand Tools',
      brand: 'Craftsman',
      price: 45.0,
      cost: 28.0,
      stock: 22,
      minStock: 10,
      status: 'discontinued',
      image: '/api/placeholder/200/200',
      lastUpdated: '2024-01-10',
    },
    {
      id: '6',
      name: 'LED Work Light',
      sku: 'LED-001',
      category: 'Electrical',
      brand: 'Milwaukee',
      price: 78.99,
      cost: 45.0,
      stock: 15,
      minStock: 8,
      status: 'active',
      image: '/api/placeholder/200/200',
      lastUpdated: '2024-01-08',
    },
  ];

  const categories = [
    'Hand Tools',
    'Power Tools',
    'Safety Equipment',
    'Electrical',
    'Hardware',
    'Fasteners',
  ];

  const getStatusColor = (status: Product['status']) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'discontinued':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStockStatus = (stock: number, minStock: number) => {
    if (stock === 0) {
      return { icon: XCircle, color: 'text-red-500', label: 'Out of Stock' };
    } else if (stock <= minStock) {
      return {
        icon: AlertTriangle,
        color: 'text-amber-500',
        label: 'Low Stock',
      };
    } else {
      return { icon: CheckCircle, color: 'text-green-500', label: 'In Stock' };
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      !filters.category || product.category === filters.category;
    const matchesStatus = !filters.status || product.status === filters.status;

    let matchesStock = true;
    if (filters.stock === 'in-stock')
      matchesStock = product.stock > product.minStock;
    else if (filters.stock === 'low-stock')
      matchesStock = product.stock <= product.minStock && product.stock > 0;
    else if (filters.stock === 'out-of-stock')
      matchesStock = product.stock === 0;

    return matchesSearch && matchesCategory && matchesStatus && matchesStock;
  });

  const handleSelectProduct = (productId: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleSelectAll = () => {
    setSelectedProducts(
      selectedProducts.length === filteredProducts.length
        ? []
        : filteredProducts.map((p) => p.id)
    );
  };

  const ProductCard = ({ product }: { product: Product }) => {
    const stockStatus = getStockStatus(product.stock, product.minStock);

    return (
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
        <div className="relative">
          <div className="h-48 bg-gray-100 flex items-center justify-center">
            <Package className="w-16 h-16 text-gray-400" />
          </div>
          <div className="absolute top-2 right-2">
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                product.status
              )}`}
            >
              {product.status}
            </span>
          </div>
          <div className="absolute top-2 left-2">
            <div className={`flex items-center gap-1 ${stockStatus.color}`}>
              <stockStatus.icon className="w-4 h-4" />
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h3 className="font-medium text-gray-900 text-sm mb-1">
                {product.name}
              </h3>
              <p className="text-xs text-gray-500">
                {product.brand} • {product.sku}
              </p>
            </div>
            <div className="relative">
              <button className="p-1 hover:bg-gray-100 rounded">
                <MoreVertical className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Price:</span>
              <span className="font-medium">${product.price}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Stock:</span>
              <span
                className={`font-medium ${
                  product.stock <= product.minStock
                    ? 'text-red-600'
                    : 'text-gray-900'
                }`}
              >
                {product.stock} units
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Category:</span>
              <span className="text-gray-700">{product.category}</span>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <Link
              href={`/products/${product.id}`}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 px-3 rounded-lg text-center transition-colors"
            >
              View Details
            </Link>
            <Link
              href={`/products/${product.id}/edit`}
              className="p-2 border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <Edit className="w-4 h-4 text-gray-600" />
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const ProductRow = ({ product }: { product: Product }) => {
    const stockStatus = getStockStatus(product.stock, product.minStock);

    return (
      <tr className="hover:bg-gray-50">
        <td className="px-4 py-3">
          <input
            type="checkbox"
            checked={selectedProducts.includes(product.id)}
            onChange={() => handleSelectProduct(product.id)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
        </td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-gray-400" />
            </div>
            <div>
              <div className="font-medium text-gray-900">{product.name}</div>
              <div className="text-sm text-gray-500">{product.sku}</div>
            </div>
          </div>
        </td>
        <td className="px-4 py-3 text-sm text-gray-700">{product.brand}</td>
        <td className="px-4 py-3 text-sm text-gray-700">{product.category}</td>
        <td className="px-4 py-3 text-sm font-medium">${product.price}</td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-2">
            <stockStatus.icon className={`w-4 h-4 ${stockStatus.color}`} />
            <span
              className={`text-sm ${
                product.stock <= product.minStock
                  ? 'text-red-600 font-medium'
                  : 'text-gray-700'
              }`}
            >
              {product.stock}
            </span>
          </div>
        </td>
        <td className="px-4 py-3">
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
              product.status
            )}`}
          >
            {product.status}
          </span>
        </td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-2">
            <Link
              href={`/products/${product.id}`}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
              title="View Details"
            >
              <Eye className="w-4 h-4 text-gray-600" />
            </Link>
            <Link
              href={`/products/${product.id}/edit`}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
              title="Edit Product"
            >
              <Edit className="w-4 h-4 text-gray-600" />
            </Link>
            <button
              className="p-1 hover:bg-gray-100 rounded transition-colors"
              title="Delete Product"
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
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-600 mt-1">Manage your inventory items</p>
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
            href="/products/new"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </Link>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products, SKUs, brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* View Toggle */}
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

          {/* Filter Toggle */}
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

        {/* Filters Panel */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  value={filters.category}
                  onChange={(e) =>
                    setFilters({ ...filters, category: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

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
                  <option value="discontinued">Discontinued</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Stock Level
                </label>
                <select
                  value={filters.stock}
                  onChange={(e) =>
                    setFilters({ ...filters, stock: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All Stock Levels</option>
                  <option value="in-stock">In Stock</option>
                  <option value="low-stock">Low Stock</option>
                  <option value="out-of-stock">Out of Stock</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price Range
                </label>
                <select
                  value={filters.priceRange}
                  onChange={(e) =>
                    setFilters({ ...filters, priceRange: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All Prices</option>
                  <option value="0-25">$0 - $25</option>
                  <option value="25-50">$25 - $50</option>
                  <option value="50-100">$50 - $100</option>
                  <option value="100+">$100+</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Showing {filteredProducts.length} of {products.length} products
          {selectedProducts.length > 0 && (
            <span className="ml-2">• {selectedProducts.length} selected</span>
          )}
        </div>

        {selectedProducts.length > 0 && (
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

      {/* Products Display */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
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
                      selectedProducts.length === filteredProducts.length &&
                      filteredProducts.length > 0
                    }
                    onChange={handleSelectAll}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Product
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Brand
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Category
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Price
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Stock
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
              {filteredProducts.map((product) => (
                <ProductRow key={product.id} product={product} />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No products found
          </h3>
          <p className="text-gray-600 mb-4">
            {searchQuery || Object.values(filters).some((f) => f)
              ? 'Try adjusting your search or filters'
              : 'Get started by adding your first product'}
          </p>
          {!searchQuery && !Object.values(filters).some((f) => f) && (
            <Link
              href="/products/new"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Your First Product
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
