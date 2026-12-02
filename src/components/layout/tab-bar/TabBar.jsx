import { cx } from '@/lib/cx';
import styles from './TabBar.module.scss';

/**
 * TabBar — the One Account mobile bottom navigation (UAT .footer-navigation).
 * Figma: ❖ Header & Footer / Tab bar.
 *
 * Shown below 992px, where it replaces the Header links and the Footer.
 *
 * @param {{label: string, href?: string, icon: React.ReactNode,
 *          active?: boolean, onClick?: Function}[]} items
 *        An item with onClick and no href renders as a button (e.g. More).
 * @param {boolean} fixed      - pin to the bottom of the viewport (default true);
 *                               set false to show it in the flow, e.g. in docs
 * @param {boolean} responsive - hide from 992px up, as on UAT (default true);
 *                               set false to show it at every width
 */
export default function TabBar({
  items = [],
  fixed = true,
  responsive = true,
  className,
  ...props
}) {
  return (
    <nav
      className={cx(styles.bar, fixed && styles.fixed, responsive && styles.responsive, className)}
      aria-label="Main"
      {...props}
    >
      {items.map((item, i) => {
        const Tag = item.href ? 'a' : 'button';
        return (
          <Tag
            key={item.href ?? i}
            className={cx(styles.item, item.active && styles.active)}
            href={item.href}
            type={Tag === 'button' ? 'button' : undefined}
            onClick={item.onClick}
            aria-current={item.active ? 'page' : undefined}
          >
            <span className={styles.indicator} aria-hidden="true">
              {item.icon}
            </span>
            <span className={styles.label}>{item.label}</span>
          </Tag>
        );
      })}
    </nav>
  );
}
