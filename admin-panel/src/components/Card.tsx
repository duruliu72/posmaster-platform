import type { ReactNode } from 'react';
import Icon from './Icon';

interface CardProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  toolbar?: ReactNode;
  children?: ReactNode;
  className?: string;
  bodyClass?: string;
}

export default function Card({ title, subtitle, toolbar, children, className = '', bodyClass = '' }: CardProps) {
  return (
    <div className={`card ${className}`}>
      {(title || toolbar) && (
        <div className="card-header">
          <div>
            {title && <h3 className="card-title">{title}</h3>}
            {subtitle && <div className="card-subtitle">{subtitle}</div>}
          </div>
          <div className="card-toolbar">
            {toolbar ?? (
              <button className="btn-icon btn-icon-sm" aria-label="More options">
                <Icon name="dots" size={18} />
              </button>
            )}
          </div>
        </div>
      )}
      <div className={`card-body ${bodyClass}`}>{children}</div>
    </div>
  );
}
