'use client';

import { cx } from '@/lib/cx';
import styles from './Badge.module.scss';

/**
 * Badge — a small count or status indicator, typically overlaid on another element.
 * Default is UAT's count badge (.notification::after): an 18px pink circle
 * with a 12px bold count, 6px over its icon's top-right corner.
 * Figma: ❖ Table, Filters & Badge / Badge.
 *
 * @param {number|string} count - the number to display; hidden when 0 unless showZero is true
 * @param {number} max          - counts above this show "max+" (e.g. "99+")
 * @param {boolean} dot         - renders a dot instead of a count
 * @param {boolean} showZero    - show the badge when count is 0
 * @param {'primary'|'accent'|'danger'|'success'|'warning'|'neutral'} variant - primary is UAT's pink
 * @param {React.ReactNode} children - the element the badge attaches to
 */
export default function Badge({
  count = 0,
  max = 99,
  dot = false,
  showZero = false,
  variant = 'primary',
  className,
  children,
  ...props
}) {
  const num = typeof count === 'number' ? count : parseInt(count, 10) || 0;
  const hidden = !dot && num === 0 && !showZero;
  const label = num > max ? `${max}+` : `${num}`;
  const tone = styles[variant] || styles.primary;

  return (
    <span className={cx(styles.wrapper, className)} {...props}>
      {children}
      {dot && !hidden ? (
        <span className={cx(styles.dot, tone)} aria-label="notification" />
      ) : !hidden ? (
        <span className={cx(styles.badge, tone)}>{label}</span>
      ) : null}
    </span>
  );
}
