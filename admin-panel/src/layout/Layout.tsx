import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  const [minimized, setMinimized] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMobileOpen(false), [location.pathname]);

  return (
    <div className={`app ${minimized ? 'sidebar-minimized' : ''} ${mobileOpen ? 'sidebar-mobile-open' : ''}`}>
      <Sidebar minimized={minimized} onToggleMinimize={() => setMinimized((v) => !v)} />
      {mobileOpen && <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />}
      <div className="app-wrapper">
        <Header onOpenMobile={() => setMobileOpen(true)} />
        <main className="app-main">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
