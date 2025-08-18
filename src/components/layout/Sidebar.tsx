// components/layout/Sidebar.tsx
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  Package,
  LayoutDashboard,
  Boxes,
  Users,
  BarChart3,
  Settings,
  FolderTree,
  Warehouse,
  X,
  ChevronRight,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  children?: NavItem[];
}

const navigation: NavItem[] = [
  {
    name: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
  },
  {
    name: 'Products',
    href: '/products',
    icon: Package,
    children: [
      { name: 'All Products', href: '/products', icon: Package },
      { name: 'Add Product', href: '/products/new', icon: Package },
      {
        name: 'Low Stock',
        href: '/products/low-stock',
        icon: Package,
        badge: '5',
      },
    ],
  },
  {
    name: 'Categories',
    href: '/categories',
    icon: FolderTree,
  },
  {
    name: 'Suppliers',
    href: '/suppliers',
    icon: Users,
  },
  {
    name: 'Inventory',
    href: '/inventory',
    icon: Warehouse,
    children: [
      { name: 'Stock Levels', href: '/inventory', icon: Boxes },
      {
        name: 'Stock Adjustments',
        href: '/inventory/adjustments',
        icon: Boxes,
      },
      {
        name: 'Reorder Alerts',
        href: '/inventory/alerts',
        icon: Boxes,
        badge: '3',
      },
    ],
  },
  {
    name: 'Reports',
    href: '/reports',
    icon: BarChart3,
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
  },
];

export default function Sidebar({
  isOpen,
  onClose,
}: SidebarProps): JSX.Element {
  const router = useRouter();
  const [expandedItems, setExpandedItems] = React.useState<string[]>([]);

  const toggleExpanded = (itemName: string): void => {
    setExpandedItems((prev) =>
      prev.includes(itemName)
        ? prev.filter((name) => name !== itemName)
        : [...prev, itemName]
    );
  };

  const isActive = (href: string): boolean => {
    if (href === '/') {
      return router.pathname === '/';
    }
    return router.pathname.startsWith(href);
  };

  const NavLink = ({
    item,
    isChild = false,
  }: {
    item: NavItem;
    isChild?: boolean;
  }) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.name);
    const active = isActive(item.href);

    return (
      <div>
        <div className="flex items-center">
          <Link
            href={item.href}
            className={`flex-1 flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              active
                ? 'bg-blue-100 text-blue-700 border-r-2 border-blue-700'
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            } ${isChild ? 'pl-8 ml-4 border-l border-gray-200' : ''}`}
          >
            <item.icon
              className={`w-5 h-5 mr-3 ${
                active ? 'text-blue-700' : 'text-gray-400'
              }`}
            />
            <span className="flex-1">{item.name}</span>
            {item.badge && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                {item.badge}
              </span>
            )}
          </Link>

          {hasChildren && (
            <button
              onClick={() => toggleExpanded(item.name)}
              className="p-1 ml-1 rounded hover:bg-gray-100"
            >
              <ChevronRight
                className={`w-4 h-4 text-gray-400 transition-transform ${
                  isExpanded ? 'rotate-90' : ''
                }`}
              />
            </button>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1">
            {item.children!.map((child) => (
              <NavLink key={child.name} item={child} isChild={true} />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white border-r border-gray-200 px-4 py-6">
          {/* Logo */}
          <div className="flex items-center gap-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
              <Package className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">
                InventoryPro
              </h1>
              <p className="text-xs text-gray-500">Hardware Management</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-1 flex-col">
            <ul className="flex flex-1 flex-col gap-y-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  <NavLink item={item} />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Mobile sidebar */}
      <div
        className={`lg:hidden fixed inset-y-0 z-50 flex w-64 flex-col transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white border-r border-gray-200 px-4 py-6">
          {/* Mobile header with close button */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                <Package className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">
                  InventoryPro
                </h1>
                <p className="text-xs text-gray-500">Hardware Management</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-md hover:bg-gray-100"
            >
              <X className="h-5 w-5 text-gray-400" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex flex-1 flex-col">
            <ul className="flex flex-1 flex-col gap-y-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  <NavLink item={item} />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
