import { useEffect, useRef, useState, type RefObject } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon, { type IconName } from '../components/Icon';
import { useTheme } from '../components/ThemeContext';
import type { Tone } from '../types';
import { useAuth } from '../auth/AuthContext';
import { roleLabels } from '../auth/users';

function useClickOutside(ref: RefObject<HTMLElement>, onClose: () => void) {
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [ref, onClose]);
}

interface Notification {
  icon: IconName;
  color: Tone;
  title: string;
  time: string;
}

const notifications: Notification[] = [
  { icon: 'cart', color: 'primary', title: 'New order #10482', time: '2 min ago' },
  { icon: 'box', color: 'warning', title: 'Low stock: Arabica Beans 1kg', time: '1 hr ago' },
  { icon: 'wallet', color: 'success', title: 'Payout of $4,820 completed', time: '3 hrs ago' },
  { icon: 'users', color: 'info', title: '5 new customers registered', time: 'Yesterday' },
];

type DropdownKey = 'notif' | 'user';

export default function Header({ onOpenMobile }: { onOpenMobile: () => void }) {
  const { mode, toggle } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const signOut = () => {
    logout();
    navigate('/login', { replace: true });
  };
  const [open, setOpen] = useState<DropdownKey | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(null));
  const flip = (k: DropdownKey) => setOpen((o) => (o === k ? null : k));

  return (
    <header className="header">
      <div className="header-left">
        <button className="btn-icon mobile-only" onClick={onOpenMobile} aria-label="Open menu">
          <Icon name="menu" />
        </button>
        <div className="header-search">
          <Icon name="search" size={18} />
          <input type="search" placeholder="Search orders, products, customers..." />
        </div>
      </div>

      <div className="header-right" ref={ref}>
        <button className="btn-icon" onClick={toggle} aria-label="Toggle theme">
          <Icon name={mode === 'light' ? 'moon' : 'sun'} />
        </button>
        <button className="btn-icon desktop-only" aria-label="Messages">
          <Icon name="chat" />
        </button>

        <div className="dropdown">
          <button className="btn-icon" onClick={() => flip('notif')} aria-label="Notifications">
            <Icon name="bell" />
            <span className="pulse-dot" />
          </button>
          {open === 'notif' && (
            <div className="dropdown-menu dropdown-wide">
              <div className="dropdown-banner">
                <div className="dropdown-banner-title">Notifications</div>
                <div className="dropdown-banner-sub">{notifications.length} new updates</div>
              </div>
              {notifications.map((n) => (
                <div key={n.title} className="notif-item">
                  <span className={`symbol symbol-40 bg-light-${n.color} text-${n.color}`}>
                    <Icon name={n.icon} size={18} />
                  </span>
                  <div className="flex-1">
                    <div className="fw-semibold">{n.title}</div>
                    <div className="text-muted fs-7">{n.time}</div>
                  </div>
                </div>
              ))}
              <a href="#all" className="dropdown-footer">View all <Icon name="chevronRight" size={14} /></a>
            </div>
          )}
        </div>

        <div className="dropdown">
          <button className="avatar-btn" onClick={() => flip('user')} aria-label="User menu">
            <span className="avatar">{user?.initials}</span>
          </button>
          {open === 'user' && (
            <div className="dropdown-menu">
              <div className="user-card">
                <span className="avatar avatar-lg">{user?.initials}</span>
                <div>
                  <div className="fw-bold">{user?.name}</div>
                  <div className="text-muted fs-7">{user?.email}</div>
                  {user && <span className="badge badge-light-success mt-1">{roleLabels[user.role]}</span>}
                </div>
              </div>
              <div className="dropdown-sep" />
              <a href="#profile" className="dropdown-item">My Profile</a>
              {user?.role === 'admin' && (
                <>
                  <a href="#store" className="dropdown-item">Store Settings</a>
                  <a href="#billing" className="dropdown-item">Billing <span className="badge badge-light-danger ms-auto">2</span></a>
                </>
              )}
              <div className="dropdown-sep" />
              <button type="button" className="dropdown-item" onClick={signOut}><Icon name="logout" size={16} /> Sign Out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
