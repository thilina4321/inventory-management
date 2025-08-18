// pages/products/[id].tsx
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import {
  ArrowLeft,
  Edit,
  Trash2,
  Package,
  DollarSign,
  BarChart3,
  Calendar,
  User,
  MapPin,
  Truck,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Plus,
  Minus,
  History,
  Tag,
  Ruler,
  Weight,
  Building,
  Phone,
  Mail,
  ExternalLink,
  Download,
  Share,
  Star,
  Copy,
  Check,
  X,
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  sku: string;
  barcode: string;
  category: string;
  supplier: string;
  brand: string;
  material: string;
  weight: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  pricing: {
    cost: number;
    sellingPrice: number;
    margin: number;
  };
  inventory: {
    currentStock: number;
    minStock: number;
    maxStock: number;
    reorderPoint: number;
  };
  status: 'active' | 'inactive' | 'discontinued';
  images: string[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  tags: string[];
}

interface StockMovement {
  id: string;
  type: 'in' | 'out' | 'adjustment';
  quantity: number;
  reason: string;
  date: string;
  user: string;
  reference?: string;
}

interface SupplierInfo {
  name: string;
  contact: string;
  email: string;
  phone: string;
  address: string;
}

export default function ProductDetailsPage(): React.ReactElement {
  const router = useRouter();
  const { id } = router.query;
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [stockAdjustment, setStockAdjustment] = useState<number>(0);
  const [showStockModal, setShowStockModal] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Mock data - in real app, this would come from API based on id
  const product: Product = {
    id: '1',
    name: 'Phillips Screwdriver Set',
    description:
      'Professional grade Phillips head screwdriver set with ergonomic handles. Includes 6 sizes: #0, #1, #2, #3, #4. Magnetic tips for easy screw handling. Chrome vanadium steel construction for durability.',
    sku: 'PSS-001',
    barcode: '1234567890123',
    category: 'Hand Tools',
    supplier: 'Hardware Plus Inc.',
    brand: 'Stanley',
    material: 'Chrome Vanadium Steel',
    weight: 1.2,
    dimensions: {
      length: 8.5,
      width: 2.0,
      height: 1.0,
    },
    pricing: {
      cost: 15.0,
      sellingPrice: 24.99,
      margin: 39.9,
    },
    inventory: {
      currentStock: 45,
      minStock: 10,
      maxStock: 100,
      reorderPoint: 15,
    },
    status: 'active',
    images: [
      '/api/placeholder/400/400',
      '/api/placeholder/400/400',
      '/api/placeholder/400/400',
    ],
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-15T14:30:00Z',
    createdBy: 'John Doe',
    tags: ['tools', 'screwdriver', 'stanley', 'professional'],
  };

  const supplierInfo: SupplierInfo = {
    name: 'Hardware Plus Inc.',
    contact: 'Mike Johnson',
    email: 'mike@hardwareplus.com',
    phone: '+1 (555) 123-4567',
    address: '123 Industrial Way, Chicago, IL 60601',
  };

  const stockMovements: StockMovement[] = [
    {
      id: '1',
      type: 'in',
      quantity: 20,
      reason: 'Purchase Order #PO-2024-001',
      date: '2024-01-15T10:00:00Z',
      user: 'John Doe',
      reference: 'PO-2024-001',
    },
    {
      id: '2',
      type: 'out',
      quantity: -5,
      reason: 'Sale - Invoice #INV-001',
      date: '2024-01-14T15:30:00Z',
      user: 'Jane Smith',
      reference: 'INV-001',
    },
    {
      id: '3',
      type: 'adjustment',
      quantity: 2,
      reason: 'Inventory count correction',
      date: '2024-01-13T09:15:00Z',
      user: 'Admin',
    },
    {
      id: '4',
      type: 'out',
      quantity: -3,
      reason: 'Sale - Invoice #INV-002',
      date: '2024-01-12T11:45:00Z',
      user: 'Jane Smith',
      reference: 'INV-002',
    },
  ];

  const getStockStatus = (stock: number, minStock: number) => {
    if (stock === 0) {
      return {
        icon: XCircle,
        color: 'text-red-500',
        bgColor: 'bg-red-50',
        label: 'Out of Stock',
        textColor: 'text-red-700',
      };
    } else if (stock <= minStock) {
      return {
        icon: AlertTriangle,
        color: 'text-amber-500',
        bgColor: 'bg-amber-50',
        label: 'Low Stock',
        textColor: 'text-amber-700',
      };
    } else {
      return {
        icon: CheckCircle,
        color: 'text-green-500',
        bgColor: 'bg-green-50',
        label: 'In Stock',
        textColor: 'text-green-700',
      };
    }
  };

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

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const handleStockAdjustment = (type: 'add' | 'subtract') => {
    const adjustment = type === 'add' ? stockAdjustment : -stockAdjustment;
    console.log('Stock adjustment:', adjustment);
    setShowStockModal(false);
    setStockAdjustment(0);
  };

  const stockStatus = getStockStatus(
    product.inventory.currentStock,
    product.inventory.minStock
  );

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Package },
    { id: 'inventory', name: 'Inventory', icon: BarChart3 },
    { id: 'history', name: 'History', icon: History },
    { id: 'supplier', name: 'Supplier', icon: Building },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/products"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-gray-600">{product.sku}</span>
              <button
                onClick={() => copyToClipboard(product.sku)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4 text-gray-400" />
                )}
              </button>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                  product.status
                )}`}
              >
                {product.status}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Share className="w-4 h-4" />
            Share
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
          <Link
            href={`/products/${product.id}/edit`}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <Edit className="w-4 h-4" />
            Edit Product
          </Link>
          <button className="p-2 border border-red-300 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Product Images */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Product Images
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {product.images.map((image, index) => (
                <div
                  key={index}
                  className="aspect-square bg-gray-100 rounded-lg overflow-hidden"
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <Package className="w-16 h-16 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.name}
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-6">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">
                      Description
                    </h4>
                    <p className="text-gray-700">{product.description}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">
                        Product Details
                      </h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Brand:</span>
                          <span className="text-gray-900">{product.brand}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Category:</span>
                          <span className="text-gray-900">
                            {product.category}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Material:</span>
                          <span className="text-gray-900">
                            {product.material}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Weight:</span>
                          <span className="text-gray-900">
                            {product.weight} lbs
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Barcode:</span>
                          <span className="text-gray-900 font-mono">
                            {product.barcode}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">
                        Dimensions
                      </h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Length:</span>
                          <span className="text-gray-900">
                            {product.dimensions.length}"
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Width:</span>
                          <span className="text-gray-900">
                            {product.dimensions.width}"
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Height:</span>
                          <span className="text-gray-900">
                            {product.dimensions.height}"
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Tags</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Inventory Tab */}
              {activeTab === 'inventory' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">
                        Stock Levels
                      </h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-500">Current Stock:</span>
                          <span className="text-lg font-semibold text-gray-900">
                            {product.inventory.currentStock} units
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Minimum Stock:</span>
                          <span className="text-gray-900">
                            {product.inventory.minStock} units
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Maximum Stock:</span>
                          <span className="text-gray-900">
                            {product.inventory.maxStock} units
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Reorder Point:</span>
                          <span className="text-gray-900">
                            {product.inventory.reorderPoint} units
                          </span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">
                        Quick Actions
                      </h4>
                      <div className="space-y-3">
                        <button
                          onClick={() => setShowStockModal(true)}
                          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          Adjust Stock
                        </button>
                        <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors">
                          <Truck className="w-4 h-4" />
                          Create Purchase Order
                        </button>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`p-4 rounded-lg border ${stockStatus.bgColor}`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <stockStatus.icon
                        className={`w-5 h-5 ${stockStatus.color}`}
                      />
                      <span className={`font-medium ${stockStatus.textColor}`}>
                        {stockStatus.label}
                      </span>
                    </div>
                    <p className={`text-sm ${stockStatus.textColor}`}>
                      {product.inventory.currentStock === 0
                        ? 'Product is out of stock. Create a purchase order to restock.'
                        : product.inventory.currentStock <=
                          product.inventory.minStock
                        ? `Stock is below minimum level (${product.inventory.minStock} units). Consider reordering.`
                        : 'Stock levels are healthy.'}
                    </p>
                  </div>
                </div>
              )}

              {/* History Tab */}
              {activeTab === 'history' && (
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">
                    Stock Movement History
                  </h4>
                  <div className="space-y-3">
                    {stockMovements.map((movement) => (
                      <div
                        key={movement.id}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2 rounded-lg ${
                              movement.type === 'in'
                                ? 'bg-green-100'
                                : movement.type === 'out'
                                ? 'bg-red-100'
                                : 'bg-blue-100'
                            }`}
                          >
                            {movement.type === 'in' ? (
                              <Plus className="w-4 h-4 text-green-600" />
                            ) : movement.type === 'out' ? (
                              <Minus className="w-4 h-4 text-red-600" />
                            ) : (
                              <Edit className="w-4 h-4 text-blue-600" />
                            )}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">
                              {movement.quantity > 0 ? '+' : ''}
                              {movement.quantity} units
                            </div>
                            <div className="text-sm text-gray-500">
                              {movement.reason}
                            </div>
                            {movement.reference && (
                              <div className="text-xs text-blue-600">
                                Ref: {movement.reference}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500">
                            {new Date(movement.date).toLocaleDateString()}
                          </div>
                          <div className="text-xs text-gray-400">
                            {movement.user}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Supplier Tab */}
              {activeTab === 'supplier' && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">
                      Supplier Information
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Company:</span>
                        <span className="text-gray-900 font-medium">
                          {supplierInfo.name}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Contact Person:</span>
                        <span className="text-gray-900">
                          {supplierInfo.contact}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Email:</span>
                        <a
                          href={`mailto:${supplierInfo.email}`}
                          className="text-blue-600 hover:text-blue-700"
                        >
                          {supplierInfo.email}
                        </a>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Phone:</span>
                        <a
                          href={`tel:${supplierInfo.phone}`}
                          className="text-blue-600 hover:text-blue-700"
                        >
                          {supplierInfo.phone}
                        </a>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Address:</span>
                        <span className="text-gray-900 text-right">
                          {supplierInfo.address}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                      <Mail className="w-4 h-4" />
                      Contact Supplier
                    </button>
                    <Link
                      href="/suppliers"
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View All Suppliers
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Pricing Card */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Pricing
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-500">Cost Price:</span>
                <span className="font-medium text-gray-900">
                  ${product.pricing.cost.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Selling Price:</span>
                <span className="font-medium text-gray-900">
                  ${product.pricing.sellingPrice.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Margin:</span>
                <span className="font-medium text-green-600">
                  {product.pricing.margin.toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200">
                <span className="text-gray-500">Profit per unit:</span>
                <span className="font-medium text-green-600">
                  $
                  {(
                    product.pricing.sellingPrice - product.pricing.cost
                  ).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Stock Status Card */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Stock Status
            </h3>
            <div className={`p-4 rounded-lg ${stockStatus.bgColor} mb-4`}>
              <div className="flex items-center gap-2 mb-2">
                <stockStatus.icon className={`w-5 h-5 ${stockStatus.color}`} />
                <span className={`font-medium ${stockStatus.textColor}`}>
                  {stockStatus.label}
                </span>
              </div>
              <div className={`text-2xl font-bold ${stockStatus.textColor}`}>
                {product.inventory.currentStock} units
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Stock Value:</span>
                <span className="font-medium">
                  $
                  {(
                    product.inventory.currentStock * product.pricing.cost
                  ).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Retail Value:</span>
                <span className="font-medium">
                  $
                  {(
                    product.inventory.currentStock *
                    product.pricing.sellingPrice
                  ).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Product Meta */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Product Information
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500">Created</div>
                  <div className="text-sm font-medium">
                    {new Date(product.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Edit className="w-4 h-4 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500">Last Updated</div>
                  <div className="text-sm font-medium">
                    {new Date(product.updatedAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500">Created By</div>
                  <div className="text-sm font-medium">{product.createdBy}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stock Adjustment Modal */}
      {showStockModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Adjust Stock
              </h2>
              <button
                onClick={() => setShowStockModal(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="text-center">
                <div className="text-sm text-gray-500">Current Stock</div>
                <div className="text-3xl font-bold text-gray-900">
                  {product.inventory.currentStock}
                </div>
                <div className="text-sm text-gray-500">units</div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Adjustment Quantity
                </label>
                <input
                  type="number"
                  value={stockAdjustment}
                  onChange={(e) => setStockAdjustment(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter quantity"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleStockAdjustment('add')}
                  disabled={stockAdjustment <= 0}
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white rounded-lg transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add Stock
                </button>
                <button
                  onClick={() => handleStockAdjustment('subtract')}
                  disabled={stockAdjustment <= 0}
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-300 text-white rounded-lg transition-colors"
                >
                  <Minus className="w-4 h-4" />
                  Remove Stock
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
