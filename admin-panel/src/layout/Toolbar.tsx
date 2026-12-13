import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

interface ToolbarProps {
  title: string;
  crumbs?: string[];
  actions?: boolean;
}

export default function Toolbar({ title, crumbs = [], actions = true }: ToolbarProps) {
  return (
    <div className="toolbar">
      <div>
        <h1 className="page-title">{title}</h1>
        <ul className="breadcrumb">
          <li><Link to="/dashboard">Home</Link></li>
          {crumbs.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
      {actions && (
        <div className="toolbar-actions">
          <button className="btn btn-light"><Icon name="filter" size={16} /> Filter</button>
          <button className="btn btn-primary"><Icon name="plus" size={16} strokeWidth={2.4} /> New Sale</button>
        </div>
      )}
    </div>
  );
}
