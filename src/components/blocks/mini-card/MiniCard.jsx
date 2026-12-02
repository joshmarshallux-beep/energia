import { cx } from '@/lib/cx';
import styles from './MiniCard.module.scss';

/**
 * MiniCard — a small purple card on brand backgrounds (UAT .mini-card-block),
 * e.g. the renewal steps. Figma: ❖ Content blocks / Mini card.
 *
 * @param {string} title
 * @param {React.ReactNode} text - optional line under the title
 * @param {string} href - makes the whole card a link
 */
export function MiniCard({ title, text, href, className, ...props }) {
  const Tag = href ? 'a' : 'div';
  return (
    <Tag className={cx(styles.card, href && styles.link, className)} href={href} {...props}>
      <p className={styles.title}>{title}</p>
      {text && <p className={styles.text}>{text}</p>}
    </Tag>
  );
}

/**
 * MiniCardSection — a titled grid of MiniCards on brand purple
 * (UAT .mini-card-listing-block.theme--dark). Figma: Mini card section.
 *
 * @param {string} title
 * @param {React.ReactNode} action - e.g. an inverse-outline Button
 * @param {{title, text?, href?}[]} items
 */
export default function MiniCardSection({ title, action, items = [], className, ...props }) {
  return (
    <section className={cx(styles.section, className)} {...props}>
      <div className={styles.inner}>
        {(title || action) && (
          <div className={styles.header}>
            {title && <h2 className={styles.sectionTitle}>{title}</h2>}
            {action}
          </div>
        )}
        <div className={styles.grid}>
          {items.map((item) => (
            <MiniCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
