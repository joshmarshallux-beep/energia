import { cx } from '@/lib/cx';
import styles from './DetailList.module.scss';

/**
 * DetailList — label / value pairs in a grid (UAT My Details card body).
 * Figma: ❖ Tabs, Card & Side nav / Detail list.
 *
 * @param {{label: string, value: React.ReactNode}[]} items - empty values show "-"
 * @param {1|2|3|4} columns - columns from 768px up; one column below
 */
export default function DetailList({ items = [], columns = 3, className, style, ...props }) {
  return (
    <dl
      className={cx(styles.root, className)}
      style={{ '--detail-columns': columns, ...style }}
      {...props}
    >
      {items.map((item) => (
        <div key={item.label} className={styles.item}>
          <dt className={styles.label}>{item.label}</dt>
          <dd className={styles.value}>{item.value || '-'}</dd>
        </div>
      ))}
    </dl>
  );
}
