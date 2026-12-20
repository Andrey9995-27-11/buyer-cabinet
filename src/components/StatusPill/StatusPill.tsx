import { Tag } from 'antd';
import type { StatusMeta } from '../../utils/status';

interface StatusPillProps {
  meta: StatusMeta;
  size?: 'md' | 'lg';
  className?: string;
}

/** Визуальная метка статуса на основе компонента Tag из Ant Design. */
export function StatusPill({ meta, size = 'md', className }: StatusPillProps) {
  return (
    <Tag
      bordered={false}
      className={`status-pill status-pill--${size}${className ? ` ${className}` : ''}`}
      style={{ color: meta.color, backgroundColor: meta.background }}
      title={meta.hint}
    >
      <span className="status-pill__dot" style={{ backgroundColor: meta.color }} aria-hidden="true" />
      <span>{meta.label}</span>
    </Tag>
  );
}
