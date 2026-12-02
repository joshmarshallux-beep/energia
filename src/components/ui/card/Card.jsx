'use client';

import { useInteractiveMotion } from '@/hooks/useInteractiveMotion';
import { cx } from '@/lib/cx';
import styles from './Card.module.scss';

/**
 * Card — a surface for grouping related content.
 *
 * @param {'elevated'|'outlined'|'filled'|'glass'|'panel'|'section'} variant
 *        section is the My Details card: title, icon and action sit in a
 *        blue-grey header strip, children in the body
 *        panel is the One Account login card; it sets its own padding
 * @param {'sm'|'md'|'lg'} padding
 * @param {boolean} interactive - adds hover lift, active press and focus ring;
 *                                renders as a <button> unless `as` says otherwise
 * @param {string} image     - hero image URL, rendered above the body
 * @param {string} imageAlt  - alt text for the hero image
 * @param {string} title
 * @param {string} description
 * @param {React.ReactNode} icon   - section only: 24px icon before the title
 * @param {React.ReactNode} action - section only: e.g. a small Edit button
 * @param {React.ReactNode} footer
 *
 * States (interactive only): hover, active, focus-visible.
 *
 * Motion: uses the `surface` amplitude — a larger lift and a gentler press
 * than a Button, on the identical curve.
 */
export default function Card({
  variant = 'elevated',
  padding = 'md',
  interactive = false,
  image,
  imageAlt = '',
  title,
  description,
  footer,
  icon,
  action,
  as,
  className,
  children,
  ...props
}) {
  const Tag = as ?? (interactive ? 'button' : 'div');
  const { ref, handlers } = useInteractiveMotion({
    preset: 'surface',
    disabled: !interactive,
  });

  if (variant === 'section') {
    const SectionTag = as ?? 'section';
    return (
      <SectionTag className={cx(styles.section, className)} {...props}>
        {(title || icon || action) && (
          <div className={styles.sectionHeader}>
            {icon && (
              <span className={styles.sectionIcon} aria-hidden="true">
                {icon}
              </span>
            )}
            {title && <h3 className={styles.sectionTitle}>{title}</h3>}
            {action && <div className={styles.sectionAction}>{action}</div>}
          </div>
        )}
        <div className={styles.sectionBody}>
          {description && <p className={styles.description}>{description}</p>}
          {children}
        </div>
        {footer && <div className={styles.sectionBody}>{footer}</div>}
      </SectionTag>
    );
  }

  return (
    <Tag
      ref={ref}
      type={Tag === 'button' ? 'button' : undefined}
      className={cx(
        styles.root,
        styles[variant] || styles.elevated,
        styles[padding] || styles.md,
        interactive && styles.interactive,
        className,
      )}
      {...(interactive ? handlers : {})}
      {...props}
    >
      {image && <img className={styles.image} src={image} alt={imageAlt} loading="lazy" />}
      {title && <h3 className={styles.title}>{title}</h3>}
      {description && <p className={styles.description}>{description}</p>}
      {children}
      {footer && <div className={styles.footer}>{footer}</div>}
    </Tag>
  );
}
