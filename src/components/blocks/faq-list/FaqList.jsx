import { ArrowRightIcon } from '@/components/icons';
import { cx } from '@/lib/cx';
import styles from './FaqList.module.scss';

/**
 * FaqList — a titled list of question links (UAT .faq-listing-block).
 * Figma: ❖ Content blocks / FAQ list and FAQ item.
 *
 * @param {string} title
 * @param {{question: string, href: string}[]} items
 */
export default function FaqList({ title, items = [], className, ...props }) {
  return (
    <section className={cx(styles.root, className)} {...props}>
      <div className={styles.inner}>
        {title && <h2 className={styles.title}>{title}</h2>}
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.href}>
              <a className={styles.item} href={item.href}>
                <span className={styles.question}>{item.question}</span>
                <span className={styles.icon} aria-hidden="true">
                  <ArrowRightIcon />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
