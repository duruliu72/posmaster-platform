import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './layout/Layout';
import Dashboard from './pages/Dashboard';
import Placeholder from './pages/Placeholder';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import ProductList from './pages/ProductList';
import { RequireAccess, RequireAuth } from './auth/guards';
import { findTrail } from './layout/menuConfig';

/** Menu routes render a placeholder; any path not in the menu redirects to the 404 page. */
function MenuPage() {
  const { pathname } = useLocation();
  if (!findTrail(pathname)) return <Navigate to="/404" replace state={{ from: pathname }} />;
  return (
    <RequireAccess>
      <Placeholder />
    </RequireAccess>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        element={
          <RequireAuth>
            <Layout />
          </RequireAuth>
        }
      >
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products/list" element={<RequireAccess><ProductList /></RequireAccess>} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<MenuPage />} />
      </Route>
    </Routes>
  );
}
