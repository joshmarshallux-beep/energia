import { cx } from '@/lib/cx';
import styles from './Link.module.scss';

/**
 * Link — an inline text link, from the One Account UAT login.
 *
 * @param {'default'|'subtle'|'inverse'|'accent'} variant
 *   default — 16px bold pink, underlined; the underline drops on hover
 *             (UAT .login-register-link, "Register now")
 *   subtle  — 14px bold, no underline until hover
 *             (UAT .link--secondary.bold, "I've forgotten my username")
 *   inverse — white on a brand background, 2px dotted underline
 *             (UAT .login-resources-link)
 *   accent  — 16px regular orange, 2px dotted underline, solid on hover
 *             (UAT .orange-link, "Missed a payment? Pay now")
 * @param {React.ElementType} as - render as another element, e.g. Next's <Link>
 *
 * States: hover, focus-visible.
 */
export default function Link({ variant = 'default', as: Tag = 'a', className, children, ...props }) {
  return (
    <Tag className={cx(styles.root, styles[variant], className)} {...props}>
      {children}
    </Tag>
  );
}
