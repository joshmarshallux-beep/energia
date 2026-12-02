import { cx } from '@/lib/cx';
import styles from './IconList.module.scss';

/**
 * IconList — icon and text rows (UAT .icon-with-text-block).
 * Figma: ❖ Content blocks / Icon list item.
 *
 * @param {{icon: React.ReactNode, text: React.ReactNode}[]} items
 */
export default function IconList({ items = [], className, ...props }) {
  return (
    <ul className={cx(styles.root, className)} {...props}>
      {items.map((item, i) => (
        <li key={i} className={styles.item}>
          <span className={styles.icon} aria-hidden="true">
            {item.icon}
          </span>
          <span className={styles.text}>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}
