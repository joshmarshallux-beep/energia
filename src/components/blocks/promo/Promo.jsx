import { cx } from '@/lib/cx';
import styles from './Promo.module.scss';

/**
 * Promo — image beside a white panel (UAT .insights-promo on the Usage page).
 * Figma: ❖ Content blocks / Promo.
 *
 * @param {string} image - image URL; the panel fills the width without one
 * @param {string} imageAlt
 * @param {string} title
 * @param {React.ReactNode} intro
 * @param {React.ReactNode} actions
 * @param {React.ReactNode} children - e.g. an IconList, or small print
 */
export default function Promo({ image, imageAlt = '', title, intro, actions, className, children, ...props }) {
  return (
    <section className={cx(styles.root, !image && styles.noImage, className)} {...props}>
      {image && <img className={styles.image} src={image} alt={imageAlt} />}
      <div className={styles.panel}>
        {title && <h2 className={styles.title}>{title}</h2>}
        {intro && <p className={styles.intro}>{intro}</p>}
        {children}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </section>
  );
}
