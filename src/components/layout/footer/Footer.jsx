import { cx } from '@/lib/cx';
import styles from './Footer.module.scss';

/**
 * Footer — the One Account footer (UAT .one-account-footer).
 * Figma: ❖ Header & Footer / Footer.
 *
 * Desktop only by default: UAT hides it below 992px, where TabBar takes over.
 *
 * @param {{label: string, href: string}[]} links - legal links
 * @param {{label: string, href: string, icon: React.ReactNode}[]} social
 * @param {React.ReactNode} rating   - slot for the Trustpilot widget
 * @param {string} copyright
 * @param {boolean} hideOnMobile     - default true, as on UAT
 */
export default function Footer({
  links = [],
  social = [],
  rating,
  copyright = 'Energia Group © All rights reserved.',
  hideOnMobile = true,
  className,
  ...props
}) {
  return (
    <footer className={cx(styles.footer, hideOnMobile && styles.hideOnMobile, className)} {...props}>
      <div className={styles.container}>
        <div className={styles.left}>
          {links.length > 0 && (
            <ul className={styles.links}>
              {links.map((link) => (
                <li key={link.href}>
                  <a className={styles.link} href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          {rating && <div className={styles.rating}>{rating}</div>}
        </div>

        <div className={styles.right}>
          {social.length > 0 && (
            <ul className={styles.social}>
              {social.map((s) => (
                <li key={s.href}>
                  <a
                    className={styles.socialLink}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          )}
          {copyright && <p className={styles.copyright}>{copyright}</p>}
        </div>
      </div>
    </footer>
  );
}
