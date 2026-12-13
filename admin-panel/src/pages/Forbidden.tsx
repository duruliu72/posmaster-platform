import { Link } from 'react-router-dom';
import Toolbar from '../layout/Toolbar';
import Card from '../components/Card';
import { useAuth } from '../auth/AuthContext';
import { roleLabels } from '../auth/users';

export default function Forbidden() {
  const { user } = useAuth();
  return (
    <>
      <Toolbar title="Access denied" crumbs={['403']} actions={false} />
      <div className="content">
        <Card title="You don't have access to this page" subtitle="Error 403" toolbar={<span />}>
          <p className="text-muted">
            Your role{user ? <> (<strong>{roleLabels[user.role]}</strong>)</> : null} isn't allowed to open this
            screen. Ask an administrator if you need access.
          </p>
          <Link to="/dashboard" className="btn btn-primary">Back to dashboard</Link>
        </Card>
      </div>
    </>
  );
}
