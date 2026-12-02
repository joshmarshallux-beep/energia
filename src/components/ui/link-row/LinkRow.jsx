import { ChevronRightIcon } from '@/components/icons';
import { cx } from '@/lib/cx';
import styles from './LinkRow.module.scss';

/**
 * LinkRow — a summary link on brand backgrounds, e.g. "My bills / Latest
 * bill…" on the mobile billing dashboard (UAT .my-card).
 * Figma: ❖ Modal & Link row / Link row.
 *
 * @param {string} title
 * @param {React.ReactNode} detail - one line under the title
 * @param {number} count - unread count; hidden when 0
 * @param {string} countLabel - screen reader text after the count, e.g. "new bills"
 * @param {React.ElementType} as - defaults to 'a'
 */
export default function LinkRow({
  title,
  detail,
  count = 0,
  countLabel = 'new',
  as: Tag = 'a',
  className,
  ...props
}) {
  return (
    <Tag className={cx(styles.root, className)} {...props}>
      <span className={styles.text}>
        <span className={styles.title}>{title}</span>
        {detail && <span className={styles.detail}>{detail}</span>}
      </span>
      {count > 0 && (
        <span className={styles.count}>
          {count}
          <span className={styles.srOnly}> {countLabel}</span>
        </span>
      )}
      <span className={styles.caret} aria-hidden="true">
        <ChevronRightIcon />
      </span>
    </Tag>
  );
}
