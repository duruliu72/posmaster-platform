import { useEffect, useMemo, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Icon from '../components/Icon';
import { menuForRole, isHeading, type MenuEntry, type MenuNode } from './menuConfig';
import { useAuth } from '../auth/AuthContext';

type OpenState = Record<string, boolean>;
type ToggleFn = (key: string, siblings: string[]) => void;

const keyOf = (parentKey: string, item: MenuEntry) => `${parentKey}/${item.title}`;

const containsPath = (item: MenuEntry, pathname: string): boolean =>
  item.to === pathname || (item.children ?? []).some((c) => containsPath(c, pathname));

const entries = (nodes: MenuNode[]): MenuEntry[] => nodes.filter((n): n is MenuEntry => !isHeading(n));

const groupKeys = (nodes: MenuEntry[], parentKey: string) =>
  nodes.filter((c) => c.children).map((c) => keyOf(parentKey, c));

/** Keys of every accordion that leads to the active route. */
function activeKeys(items: MenuEntry[], pathname: string, parentKey = ''): string[] {
  for (const it of items) {
    if (!it.children) continue;
    const key = keyOf(parentKey, it);
    if (containsPath(it, pathname)) return [key, ...activeKeys(it.children, pathname, key)];
  }
  return [];
}

interface MenuItemProps {
  item: MenuEntry;
  depth: number;
  parentKey: string;
  siblings: string[];
  open: OpenState;
  onToggle: ToggleFn;
  pathname: string;
}

function MenuItem({ item, depth, parentKey, siblings, open, onToggle, pathname }: MenuItemProps) {
  const key = keyOf(parentKey, item);
  const isOpen = !!open[key];

  const lead =
    depth === 0 ? (
      <span className="menu-icon"><Icon name={item.icon ?? 'dashboard'} /></span>
    ) : (
      <span className="menu-bullet"><span className="bullet-dot" /></span>
    );

  if (!item.children) {
    return (
      <div className="menu-item">
        <NavLink to={item.to ?? '#'} end className={`menu-link depth-${depth}`} title={item.title}>
          {lead}
          <span className="menu-title">{item.title}</span>
          {item.badge && <span className="menu-badge">{item.badge}</span>}
        </NavLink>
      </div>
    );
  }

  const isActiveTrail = containsPath(item, pathname);
  const childSiblings = groupKeys(item.children, key);

  return (
    <div className={`menu-item menu-accordion ${isOpen ? 'show' : ''}`}>
      <button
        type="button"
        className={`menu-link depth-${depth} ${isActiveTrail ? 'here' : ''}`}
        onClick={() => onToggle(key, siblings)}
        aria-expanded={isOpen}
        title={item.title}
      >
        {lead}
        <span className="menu-title">{item.title}</span>
        {item.badge && <span className="menu-badge">{item.badge}</span>}
        <span className="menu-arrow"><Icon name="chevronRight" size={14} strokeWidth={2.2} /></span>
      </button>
      <div className="menu-sub">
        <div className="menu-sub-inner">
          {item.children.map((child) => (
            <MenuItem
              key={child.title}
              item={child}
              depth={depth + 1}
              parentKey={key}
              siblings={childSiblings}
              open={open}
              onToggle={onToggle}
              pathname={pathname}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

interface SidebarProps {
  minimized: boolean;
  onToggleMinimize: () => void;
}

export default function Sidebar({ minimized, onToggleMinimize }: SidebarProps) {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const menu = useMemo(() => (user ? menuForRole(user.role) : []), [user]);
  const topEntries = useMemo(() => entries(menu), [menu]);
  const topSiblings = useMemo(() => groupKeys(topEntries, ''), [topEntries]);
  const [open, setOpen] = useState<OpenState>(() =>
    Object.fromEntries(activeKeys(topEntries, pathname).map((k) => [k, true]))
  );

  // Expand the trail of the current route whenever it changes.
  useEffect(() => {
    const keys = activeKeys(topEntries, pathname);
    if (keys.length) setOpen((o) => ({ ...o, ...Object.fromEntries(keys.map((k) => [k, true])) }));
  }, [pathname, topEntries]);

  // Accordion behaviour: opening an item closes its siblings (and their descendants).
  const onToggle: ToggleFn = (key, siblings) =>
    setOpen((o) => {
      const next: OpenState = { ...o };
      const willOpen = !o[key];
      if (willOpen) {
        siblings
          .filter((s) => s !== key)
          .forEach((s) => {
            Object.keys(next).forEach((k) => {
              if (k === s || k.startsWith(`${s}/`)) delete next[k];
            });
          });
      }
      next[key] = willOpen;
      return next;
    });

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <NavLink to="/dashboard" className="logo">
          <span className="logo-mark"><Icon name="store" size={18} strokeWidth={2} /></span>
          <span className="logo-text">POS Master</span>
        </NavLink>
        <button
          className={`sidebar-toggle ${minimized ? 'is-active' : ''}`}
          onClick={onToggleMinimize}
          aria-label="Toggle sidebar"
        >
          <Icon name="chevronLeft" size={16} strokeWidth={2.2} />
        </button>
      </div>

      <nav className="sidebar-menu">
        {menu.map((item, i) =>
          isHeading(item) ? (
            <div key={`h${i}`} className="menu-heading">{item.heading}</div>
          ) : (
            <MenuItem
              key={item.title}
              item={item}
              depth={0}
              parentKey=""
              siblings={topSiblings}
              open={open}
              onToggle={onToggle}
              pathname={pathname}
            />
          )
        )}
      </nav>

      <div className="sidebar-footer">
        <a href="#help" className="btn-sidebar" title="Help center">
          <Icon name="help" size={18} />
          <span className="menu-title">Help Center</span>
        </a>
      </div>
    </aside>
  );
}
