import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate, type Location } from 'react-router-dom';
import Icon from '../components/Icon';
import { useAuth } from '../auth/AuthContext';
import { useTheme } from '../components/ThemeContext';
import { demoAccounts, roleLabels } from '../auth/users';

export default function Login() {
  const { user, login } = useAuth();
  const { mode, toggle } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: Location } | null)?.from?.pathname ?? '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to={from} replace />;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Enter your email and password.');
      return;
    }
    setLoading(true);
    try {
      await login(email, password, remember);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed.');
      setLoading(false);
    }
  };

  const fill = (acc: (typeof demoAccounts)[number]) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setError('');
  };

  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <div className="logo">
          <span className="logo-mark"><Icon name="store" size={18} strokeWidth={2} /></span>
          <span className="logo-text">POS Master</span>
        </div>
        <div className="auth-aside-copy">
          <h2>Run every register from one place.</h2>
          <p>Sales, inventory, customers and reports for your whole store, with access tailored to each team member.</p>
        </div>
        <div className="auth-aside-foot">© {new Date().getFullYear()} POS Master</div>
      </aside>

      <main className="auth-main">
        <button className="btn-icon auth-theme" onClick={toggle} aria-label="Toggle theme">
          <Icon name={mode === 'light' ? 'moon' : 'sun'} />
        </button>

        <form className="auth-form" onSubmit={onSubmit} noValidate>
          <h1 className="auth-title">Sign in</h1>
          <p className="text-muted auth-sub">Welcome back. Sign in to your store dashboard.</p>

          {error && <div className="alert alert-danger" role="alert">{error}</div>}

          <label className="form-label" htmlFor="email">Email</label>
          <input
            id="email"
            className="form-control"
            type="email"
            autoComplete="username"
            placeholder="you@store.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoFocus
          />

          <label className="form-label" htmlFor="password">Password</label>
          <div className="input-group">
            <input
              id="password"
              className="form-control"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="input-addon"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <label className="form-check">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
            Keep me signed in
          </label>

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? <span className="spinner" /> : 'Sign in'}
          </button>

          <div className="demo-box">
            <div className="demo-title">Demo accounts <span className="text-muted">— click to fill</span></div>
            {demoAccounts.map((acc) => (
              <button type="button" key={acc.id} className="demo-account" onClick={() => fill(acc)}>
                <span className="avatar avatar-sm">{acc.initials}</span>
                <span className="flex-1">
                  <span className="demo-role">{roleLabels[acc.role]}</span>
                  <span className="demo-cred">{acc.email} / {acc.password}</span>
                </span>
                <Icon name="chevronRight" size={14} />
              </button>
            ))}
          </div>
        </form>
      </main>
    </div>
  );
}
