import type { IconName } from '../components/Icon';
import type { Role } from '../auth/users';

export interface MenuHeading {
  heading: string;
}

export interface MenuEntry {
  title: string;
  /** Icon shown for top-level entries only. */
  icon?: IconName;
  badge?: string;
  /** Route for leaf entries. */
  to?: string;
  /** Nested entries; any depth renders as an accordion. */
  children?: MenuEntry[];
  /** Roles allowed to see/open this entry. Omitted = inherit from parent (top level: everyone). */
  roles?: Role[];
}

const STAFF: Role[] = ['admin', 'manager'];
const ADMIN: Role[] = ['admin'];

export type MenuNode = MenuHeading | MenuEntry;

export const isHeading = (n: MenuNode): n is MenuHeading => 'heading' in n;

export const menu: MenuNode[] = [
  {
    title: 'Dashboards',
    icon: 'dashboard',
    children: [
      { title: 'Default', to: '/dashboard' },
      { title: 'Sales Overview', to: '/dashboards/sales', roles: STAFF },
      { title: 'Analytics', to: '/dashboards/analytics', roles: STAFF },
    ],
  },

  { heading: 'Sales' },
  {
    title: 'Orders',
    icon: 'cart',
    badge: '12',
    children: [
      { title: 'Order List', to: '/orders/list' },
      { title: 'Order Details', to: '/orders/details' },
      { title: 'Create Order', to: '/orders/create' },
      { title: 'Returns', to: '/orders/returns', roles: STAFF },
    ],
  },
  {
    title: 'Customers',
    icon: 'users',
    children: [
      { title: 'Customer List', to: '/customers/list' },
      { title: 'Groups', to: '/customers/groups', roles: STAFF },
      {
        title: 'Loyalty',
        roles: STAFF,
        children: [
          { title: 'Points', to: '/customers/loyalty/points' },
          { title: 'Rewards', to: '/customers/loyalty/rewards' },
          { title: 'Tiers', to: '/customers/loyalty/tiers' },
        ],
      },
    ],
  },
  { title: 'Registers', icon: 'wallet', to: '/registers' },

  { heading: 'Catalog' },
  {
    title: 'Products',
    icon: 'box',
    children: [
      { title: 'Product List', to: '/products/list' },
      { title: 'Add Product', to: '/products/add', roles: STAFF },
      { title: 'Categories', to: '/products/categories', roles: STAFF },
      {
        title: 'Variants',
        roles: STAFF,
        children: [
          { title: 'Sizes', to: '/products/variants/sizes' },
          { title: 'Colors', to: '/products/variants/colors' },
          { title: 'Modifiers', to: '/products/variants/modifiers' },
        ],
      },
    ],
  },
  {
    title: 'Inventory',
    icon: 'layers',
    roles: STAFF,
    children: [
      { title: 'Stock Levels', to: '/inventory/stock' },
      { title: 'Transfers', to: '/inventory/transfers' },
      { title: 'Suppliers', to: '/inventory/suppliers' },
      { title: 'Purchase Orders', to: '/inventory/purchase-orders' },
    ],
  },

  { heading: 'Insights' },
  {
    title: 'Reports',
    icon: 'chart',
    roles: STAFF,
    children: [
      {
        title: 'Sales Reports',
        children: [
          { title: 'Daily', to: '/reports/sales/daily' },
          { title: 'Monthly', to: '/reports/sales/monthly' },
          { title: 'Yearly', to: '/reports/sales/yearly' },
        ],
      },
      { title: 'Product Performance', to: '/reports/products' },
      { title: 'Staff Performance', to: '/reports/staff' },
    ],
  },
  {
    title: 'Settings',
    icon: 'settings',
    roles: ADMIN,
    children: [
      { title: 'General', to: '/settings/general' },
      { title: 'Payments', to: '/settings/payments' },
      { title: 'Taxes', to: '/settings/taxes' },
      {
        title: 'Users & Roles',
        children: [
          { title: 'Users', to: '/settings/users' },
          { title: 'Roles', to: '/settings/roles' },
          { title: 'Permissions', to: '/settings/permissions' },
        ],
      },
    ],
  },
];

/** Trail of titles leading to a path (used for breadcrumbs / page titles). */
export function findTrail(pathname: string, items: MenuNode[] = menu, trail: string[] = []): string[] | null {
  for (const it of items) {
    if (isHeading(it)) continue;
    const next = [...trail, it.title];
    if (it.to === pathname) return next;
    if (it.children) {
      const found = findTrail(pathname, it.children, next);
      if (found) return found;
    }
  }
  return null;
}

/** Can `role` open `pathname`? The deepest `roles` along the menu trail wins; paths not in the menu are open. */
export function canAccessPath(pathname: string, role: Role, items: MenuNode[] = menu, inherited?: Role[]): boolean {
  for (const it of items) {
    if (isHeading(it)) continue;
    const allowed = it.roles ?? inherited;
    if (it.to === pathname) return !allowed || allowed.includes(role);
    if (it.children && hasPath(it.children, pathname)) return canAccessPath(pathname, role, it.children, allowed);
  }
  return true;
}

const hasPath = (items: MenuEntry[], pathname: string): boolean =>
  items.some((c) => c.to === pathname || (!!c.children && hasPath(c.children, pathname)));

/** The menu trimmed to what `role` may see: empty groups and orphaned headings are dropped. */
export function menuForRole(role: Role, items: MenuNode[] = menu, inherited?: Role[]): MenuNode[] {
  const kept: MenuNode[] = [];
  for (const it of items) {
    if (isHeading(it)) {
      kept.push(it);
      continue;
    }
    const allowed = it.roles ?? inherited;
    if (allowed && !allowed.includes(role)) continue;
    if (it.children) {
      const children = menuForRole(role, it.children, allowed) as MenuEntry[];
      if (children.length) kept.push({ ...it, children });
    } else {
      kept.push(it);
    }
  }
  // Drop headings not followed by at least one entry.
  return kept.filter((n, i) => !isHeading(n) || (kept[i + 1] !== undefined && !isHeading(kept[i + 1])));
}
