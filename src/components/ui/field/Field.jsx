'use client';

import { cx } from '@/lib/cx';
import styles from './Field.module.scss';

/**
 * Field — the shared chrome around a form control: label, the control itself,
 * and one line of helper or error text.
 *
 * Input, Textarea, Select and SearchBar all compose this, so the label
 * typography, the spacing and the error colour are defined exactly once.
 * (Equivalent to FormControl in MUI / Chakra.)
 *
 * @param {string} label
 * @param {string} helperText
 * @param {string} error       - when present, replaces helperText and turns red
 * @param {string} htmlFor     - id of the control this label points at
 * @param {string} describedById - id given to the help text for aria-describedby
 * @param {React.ReactNode} labelAction - control at the end of the label row,
 *                                        e.g. PasswordInput's Show / Hide toggle
 * @param {React.ReactNode} footer      - content under the control, e.g. a
 *                                        "forgotten my password" Link
 * @param {boolean} inverse - white label, for brand (purple) backgrounds
 */
export default function Field({
  label,
  helperText,
  error,
  required = false,
  disabled = false,
  fullWidth = true,
  htmlFor,
  describedById,
  as,
  className,
  labelAction,
  footer,
  inverse = false,
  children,
}) {
  const hasError = Boolean(error);
  const message = error || helperText;
  const LabelTag = as || 'label';

  return (
    <div className={cx(styles.root, fullWidth && styles.fullWidth, className)}>
      {label && labelAction ? (
        <div className={styles.labelRow}>
          <LabelTag
            className={cx(styles.label, disabled && styles.disabled, inverse && styles.inverse)}
            htmlFor={htmlFor}
          >
            {label}
            {required && (
              <span data-required aria-hidden="true">
                *
              </span>
            )}
          </LabelTag>
          {labelAction}
        </div>
      ) : label && (
        <LabelTag
          className={cx(styles.label, disabled && styles.disabled, inverse && styles.inverse)}
          htmlFor={htmlFor}
        >
          {label}
          {required && (
            <span data-required aria-hidden="true">
              *
            </span>
          )}
        </LabelTag>
      )}

      {children}

      {message && (
        <span
          id={describedById}
          className={cx(styles.help, hasError && styles.error)}
          role={hasError ? 'alert' : undefined}
        >
          {message}
        </span>
      )}

      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
}
