// pages/categories/index.tsx
import React, { useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  FolderTree,
  Package,
  ChevronRight,
  ChevronDown,
  MoreVertical,
  Eye,
  Grid3X3,
  List,
  X,
  Save,
  Folder,
  Tag,
} from 'lucide-react';

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  productCount: number;
  isActive: boolean;
  image?: string;
  createdAt: string;
  updatedAt: string;
  children?: Category[];
}

interface CategoryFormData {
  name: string;
  description: string;
  parentId: string;
  isActive: boolean;
}

export default function CategoriesPage(): React.ReactElement {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'tree' | 'list'>('tree');
  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    '1',
    '2',
  ]);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState<CategoryFormData>({
    name: '',
    description: '',
    parentId: '',
    isActive: true,
  });

  // Mock data - in real app, this would come from API
  const categories: Category[] = [
    {
      id: '1',
      name: 'Hand Tools',
      description: 'Manual tools for various tasks',
      productCount: 45,
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-15T10:30:00Z',
      children: [
        {
          id: '1-1',
          name: 'Screwdrivers',
          description: 'Phillips and flathead screwdrivers',
          parentId: '1',
          productCount: 12,
          isActive: true,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-10T14:20:00Z',
        },
        {
          id: '1-2',
          name: 'Hammers',
          description: 'Various types of hammers',
          parentId: '1',
          productCount: 8,
          isActive: true,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-12T09:15:00Z',
        },
        {
          id: '1-3',
          name: 'Wrenches',
          description: 'Adjustable and fixed wrenches',
          parentId: '1',
          productCount: 15,
          isActive: true,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-08T16:45:00Z',
        },
        {
          id: '1-4',
          name: 'Pliers',
          description: 'Needle nose, standard, and specialty pliers',
          parentId: '1',
          productCount: 10,
          isActive: true,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-14T11:30:00Z',
        },
      ],
    },
    {
      id: '2',
      name: 'Power Tools',
      description: 'Electric and battery-powered tools',
      productCount: 28,
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-14T15:20:00Z',
      children: [
        {
          id: '2-1',
          name: 'Drills',
          description: 'Cordless and corded drills',
          parentId: '2',
          productCount: 15,
          isActive: true,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-13T12:10:00Z',
        },
        {
          id: '2-2',
          name: 'Saws',
          description: 'Circular, jig, and reciprocating saws',
          parentId: '2',
          productCount: 8,
          isActive: true,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-11T08:25:00Z',
        },
        {
          id: '2-3',
          name: 'Sanders',
          description: 'Orbital and belt sanders',
          parentId: '2',
          productCount: 5,
          isActive: true,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-09T14:40:00Z',
        },
      ],
    },
    {
      id: '3',
      name: 'Safety Equipment',
      description: 'Personal protective equipment',
      productCount: 32,
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-12T13:15:00Z',
      children: [
        {
          id: '3-1',
          name: 'Eye Protection',
          description: 'Safety glasses and goggles',
          parentId: '3',
          productCount: 12,
          isActive: true,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-10T10:20:00Z',
        },
        {
          id: '3-2',
          name: 'Hand Protection',
          description: 'Work gloves and protective gear',
          parentId: '3',
          productCount: 15,
          isActive: true,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-11T16:30:00Z',
        },
        {
          id: '3-3',
          name: 'Head Protection',
          description: 'Hard hats and helmets',
          parentId: '3',
          productCount: 5,
          isActive: true,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-08T09:45:00Z',
        },
      ],
    },
    {
      id: '4',
      name: 'Fasteners',
      description: 'Screws, bolts, nuts, and washers',
      productCount: 67,
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-13T11:20:00Z',
    },
    {
      id: '5',
      name: 'Electrical',
      description: 'Electrical components and tools',
      productCount: 23,
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-14T14:10:00Z',
    },
    {
      id: '6',
      name: 'Deprecated Items',
      description: 'Old category for discontinued items',
      productCount: 3,
      isActive: false,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-05T10:00:00Z',
    },
  ];

  const toggleExpanded = (categoryId: string): void => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleAddCategory = (): void => {
    setEditingCategory(null);
    setFormData({
      name: '',
      description: '',
      parentId: '',
      isActive: true,
    });
    setShowModal(true);
  };

  const handleEditCategory = (category: Category): void => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description,
      parentId: category.parentId || '',
      isActive: category.isActive,
    });
    setShowModal(true);
  };

  const handleSaveCategory = (): void => {
    console.log('Saving category:', formData);
    setShowModal(false);
    setEditingCategory(null);
  };

  const handleDeleteCategory = (categoryId: string): void => {
    if (confirm('Are you sure you want to delete this category?')) {
      console.log('Deleting category:', categoryId);
    }
  };

  const filteredCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const flattenCategories = (cats: Category[]): Category[] => {
    const result: Category[] = [];
    cats.forEach((cat) => {
      result.push(cat);
      if (cat.children) {
        result.push(...flattenCategories(cat.children));
      }
    });
    return result;
  };

  const TreeNode = ({
    category,
    level = 0,
  }: {
    category: Category;
    level?: number;
  }) => {
    const hasChildren = category.children && category.children.length > 0;
    const isExpanded = expandedCategories.includes(category.id);

    return (
      <div>
        <div
          className={`flex items-center gap-2 p-3 hover:bg-gray-50 rounded-lg group ${
            !category.isActive ? 'opacity-60' : ''
          }`}
          style={{ paddingLeft: `${level * 24 + 12}px` }}
        >
          {hasChildren ? (
            <button
              onClick={() => toggleExpanded(category.id)}
              className="p-1 hover:bg-gray-200 rounded transition-colors"
            >
              {isExpanded ? (
                <ChevronDown className="w-4 h-4 text-gray-600" />
              ) : (
                <ChevronRight className="w-4 h-4 text-gray-600" />
              )}
            </button>
          ) : (
            <div className="w-6" />
          )}

          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <Folder className="w-4 h-4 text-blue-600" />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-medium text-gray-900">{category.name}</h3>
              {!category.isActive && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  Inactive
                </span>
              )}
            </div>
            <p className="text-sm text-gray-500">{category.description}</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">
              {category.productCount} products
            </span>

            <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
              <Link
                href={`/products?category=${category.id}`}
                className="p-1 hover:bg-gray-200 rounded transition-colors"
                title="View Products"
              >
                <Eye className="w-4 h-4 text-gray-600" />
              </Link>
              <button
                onClick={() => handleEditCategory(category)}
                className="p-1 hover:bg-gray-200 rounded transition-colors"
                title="Edit Category"
              >
                <Edit className="w-4 h-4 text-gray-600" />
              </button>
              <button
                onClick={() => handleDeleteCategory(category.id)}
                className="p-1 hover:bg-gray-200 rounded transition-colors"
                title="Delete Category"
              >
                <Trash2 className="w-4 h-4 text-red-600" />
              </button>
            </div>
          </div>
        </div>

        {hasChildren && isExpanded && (
          <div>
            {category.children!.map((child) => (
              <TreeNode key={child.id} category={child} level={level + 1} />
            ))}
          </div>
        )}
      </div>
    );
  };

  const ListItem = ({ category }: { category: Category }) => (
    <div
      className={`flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 ${
        !category.isActive ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
          <Folder className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-gray-900">{category.name}</h3>
            {category.parentId && (
              <span className="text-xs text-gray-500">(Sub-category)</span>
            )}
            {!category.isActive && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                Inactive
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500">{category.description}</p>
          <p className="text-xs text-gray-400 mt-1">
            Created: {new Date(category.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="font-medium text-gray-900">
            {category.productCount}
          </div>
          <div className="text-xs text-gray-500">products</div>
        </div>

        <div className="flex items-center gap-1">
          <Link
            href={`/products?category=${category.id}`}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="View Products"
          >
            <Eye className="w-4 h-4 text-gray-600" />
          </Link>
          <button
            onClick={() => handleEditCategory(category)}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Edit Category"
          >
            <Edit className="w-4 h-4 text-gray-600" />
          </button>
          <button
            onClick={() => handleDeleteCategory(category.id)}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Delete Category"
          >
            <Trash2 className="w-4 h-4 text-red-600" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
          <p className="text-gray-600 mt-1">
            Organize your products into categories
          </p>
        </div>
        <button
          onClick={handleAddCategory}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Category
        </button>
      </div>

      {/* Search and Controls */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('tree')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'tree'
                  ? 'bg-blue-100 text-blue-600'
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
              title="Tree View"
            >
              <FolderTree className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-blue-100 text-blue-600'
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Categories Display */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        {viewMode === 'tree' ? (
          <div className="space-y-2">
            {filteredCategories.map((category) => (
              <TreeNode key={category.id} category={category} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {flattenCategories(filteredCategories).map((category) => (
              <ListItem key={category.id} category={category} />
            ))}
          </div>
        )}

        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <FolderTree className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No categories found
            </h3>
            <p className="text-gray-600 mb-4">
              {searchQuery
                ? 'Try adjusting your search terms'
                : 'Get started by creating your first category'}
            </p>
            {!searchQuery && (
              <button
                onClick={handleAddCategory}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                Create First Category
              </button>
            )}
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                {editingCategory ? 'Edit Category' : 'Add New Category'}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter category name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter category description"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Parent Category
                </label>
                <select
                  value={formData.parentId}
                  onChange={(e) =>
                    setFormData({ ...formData, parentId: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">None (Top Level)</option>
                  {categories
                    .filter((cat) => cat.id !== editingCategory?.id)
                    .map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                </select>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) =>
                    setFormData({ ...formData, isActive: e.target.checked })
                  }
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label
                  htmlFor="isActive"
                  className="ml-2 text-sm text-gray-700"
                >
                  Active category
                </label>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCategory}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                <Save className="w-4 h-4" />
                {editingCategory ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
