'use client';

import { BannerCloseIcon } from '@/components/icons';
import { cx } from '@/lib/cx';
import styles from './MessageBar.module.scss';

/**
 * MessageBar — the site-wide message under the header (UAT .messagingblock).
 * Figma: ❖ Alert & Message / MessageBar.
 *
 * @param {() => void} onDismiss - renders the round close button when provided
 */
export default function MessageBar({ onDismiss, className, children, ...props }) {
  return (
    <div role="status" className={cx(styles.root, className)} {...props}>
      <div className={styles.message}>{children}</div>
      {onDismiss && (
        <button type="button" className={styles.dismiss} onClick={onDismiss} aria-label="Dismiss message">
          <BannerCloseIcon />
        </button>
      )}
    </div>
  );
}
