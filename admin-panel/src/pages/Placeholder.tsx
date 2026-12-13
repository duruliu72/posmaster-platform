import { useLocation } from 'react-router-dom';
import Toolbar from '../layout/Toolbar';
import Card from '../components/Card';
import { findTrail } from '../layout/menuConfig';

export default function Placeholder({ title }: { title?: string }) {
  const { pathname } = useLocation();
  const trail = findTrail(pathname) ?? [title ?? 'Untitled'];
  const pageTitle = title ?? trail[trail.length - 1];

  return (
    <>
      <Toolbar title={pageTitle} crumbs={trail} actions={false} />
      <div className="content">
        <Card title={pageTitle} subtitle="This page is ready for your content">
          <p className="text-muted">
            Build out the <strong>{pageTitle}</strong> screen in <code>src/pages</code> and register it in{' '}
            <code>src/App.tsx</code>.
          </p>
        </Card>
      </div>
    </>
  );
}
