import { ChevronRightIcon } from '@/components/icons';
import { cx } from '@/lib/cx';
import styles from './SideNav.module.scss';

/**
 * SideNav — the section menu beside a page's content (UAT .panel-selectors
 * on My Details). Figma: ❖ Tabs, Card & Side nav / Side nav.
 *
 * @param {{label: string, href?: string, icon?: React.ReactNode,
 *          active?: boolean, onClick?: Function}[]} items
 *        An item with onClick and no href renders as a button.
 * @param {string} label - accessible name for the nav landmark
 */
export default function SideNav({ items = [], label = 'Sections', className, ...props }) {
  return (
    <nav className={cx(styles.root, className)} aria-label={label} {...props}>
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
            <span className={styles.title}>
              {item.icon && (
                <span className={styles.icon} aria-hidden="true">
                  {item.icon}
                </span>
              )}
              <span className={styles.label}>{item.label}</span>
            </span>
            <span className={styles.caret} aria-hidden="true">
              <ChevronRightIcon />
            </span>
          </Tag>
        );
      })}
    </nav>
  );
}
