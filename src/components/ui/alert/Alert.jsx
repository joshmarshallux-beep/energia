'use client';

import { CloseIcon } from '@/components/icons';
import { cx } from '@/lib/cx';
import styles from './Alert.module.scss';

/**
 * Alert — an inline notice (UAT .alert). Figma: ❖ Alert & Message / Alert.
 *
 * @param {'primary'|'secondary'} variant - primary is pink, secondary orange
 * @param {string} title       - optional heading (alert-title text style)
 * @param {React.ReactNode} icon - optional leading icon; UAT alerts have none
 * @param {() => void} onDismiss - renders a close button when provided
 * @param {'status'|'alert'} role - use 'alert' only for urgent messages
 */
export default function Alert({
  variant = 'primary',
  title,
  icon,
  onDismiss,
  role = 'status',
  className,
  children,
  ...props
}) {
  return (
    <div role={role} className={cx(styles.root, styles[variant] || styles.primary, className)} {...props}>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}

      <div className={styles.body}>
        {title && <strong className={styles.title}>{title}</strong>}
        {children && <div className={styles.message}>{children}</div>}
      </div>

      {onDismiss && (
        <button type="button" className={styles.dismiss} onClick={onDismiss} aria-label="Dismiss">
          <CloseIcon />
        </button>
      )}
    </div>
  );
}
