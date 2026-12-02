import { cx } from '@/lib/cx';
import styles from './Banner.module.scss';

/**
 * Banner — the hero at the top of a content page (UAT .banner-block--no_image).
 * Figma: ❖ Content blocks / Banner.
 *
 * @param {string} title
 * @param {React.ReactNode} text - the intro line(s)
 * @param {React.ReactNode} actions - usually one or two Buttons
 * @param {React.ElementType} titleAs - heading level, defaults to h1
 */
export default function Banner({ title, text, actions, titleAs: Title = 'h1', className, children, ...props }) {
  return (
    <section className={cx(styles.root, className)} {...props}>
      <div className={styles.inner}>
        {title && <Title className={styles.title}>{title}</Title>}
        {text && <p className={styles.text}>{text}</p>}
        {children}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </section>
  );
}
