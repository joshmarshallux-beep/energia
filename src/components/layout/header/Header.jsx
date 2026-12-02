import { BellIcon, EnergiaLogo } from '@/components/icons';
import Badge from '@/components/ui/badge';
import { cx } from '@/lib/cx';
import styles from './Header.module.scss';

/**
 * Header — the One Account top bar (UAT .navigation-header).
 * Figma: ❖ Header & Footer / Header.
 *
 * Desktop: logo, icon-and-label links, then notifications. Below 992px the
 * links are hidden (TabBar takes over) and only the logo and notifications
 * stay.
 *
 * @param {React.ReactNode} logo   - defaults to the colour Energia wordmark
 * @param {string} logoHref
 * @param {{label: React.ReactNode, href?: string, icon?: React.ReactNode,
 *          active?: boolean, onClick?: Function, ariaLabel?: string}[]} links
 *        A link with onClick and no href renders as a button (e.g. More).
 *        The active link (current page) is pink and gets aria-current.
 * @param {{count?: number, href: string, label?: string}} notifications
 */
export default function Header({
  logo,
  logoHref = '/',
  links = [],
  notifications,
  className,
  ...props
}) {
  return (
    <header className={cx(styles.header, className)} {...props}>
      <div className={styles.container}>
        <a className={styles.logo} href={logoHref}>
          {logo ?? <EnergiaLogo />}
        </a>

        <nav className={styles.actions} aria-label="Main">
          {links.map((link, i) => {
            const Tag = link.href ? 'a' : 'button';
            return (
              <Tag
                key={link.href ?? i}
                className={cx(styles.link, link.active && styles.active)}
                href={link.href}
                type={Tag === 'button' ? 'button' : undefined}
                onClick={link.onClick}
                aria-current={link.active ? 'page' : undefined}
                aria-label={link.ariaLabel}
              >
                {link.icon}
                {link.label && <span className={styles.label}>{link.label}</span>}
              </Tag>
            );
          })}

          {notifications && (
            <a
              className={styles.notifications}
              href={notifications.href}
              aria-label={
                notifications.count
                  ? `${notifications.label ?? 'Notifications'}, ${notifications.count} unread`
                  : notifications.label ?? 'Notifications'
              }
            >
              {/* UAT puts the count on the 44px icon box, so the badge wraps the whole button */}
              <Badge count={notifications.count ?? 0} aria-hidden="true" className={styles.bellBadge}>
                <span className={styles.bell}>
                  <BellIcon />
                </span>
              </Badge>
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
