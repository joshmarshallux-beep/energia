'use client';

import { useId, useState } from 'react';
import Field from '@/components/ui/field';
import { cx } from '@/lib/cx';
import styles from './Input.module.scss';

/**
 * Input — standard single-line text field.
 *
 * @param {string} label
 * @param {string} helperText - hint shown under the field
 * @param {string} error      - message shown instead of helperText; turns the field red
 * @param {'sm'|'md'|'lg'} size
 * @param {'default'|'prominent'} variant - prominent is the sign-in field
 *        (UAT .form__input: 53px, grey border, 18px regular); it ignores size
 * @param {React.ReactNode} iconLeft
 * @param {React.ReactNode} iconRight
 * @param {React.ReactNode} labelAction - control at the end of the label row
 * @param {React.ReactNode} footer      - content under the field, e.g. a Link
 *
 * States: hover, focus, error, disabled, read-only.
 *
 * Focus is tracked in state and published to the shell as `data-focused`
 * rather than relying on `:has()`, so the shared focus ring works in every
 * browser the project targets.
 */
export default function Input({
  label,
  helperText,
  error,
  size = 'md',
  variant = 'default',
  iconLeft,
  iconRight,
  labelAction,
  footer,
  required = false,
  disabled = false,
  fullWidth = true,
  id,
  className,
  onFocus,
  onBlur,
  ...props
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const describedById = `${inputId}-description`;
  const [focused, setFocused] = useState(false);

  const hasError = Boolean(error);

  const handleFocus = (event) => {
    setFocused(true);
    onFocus?.(event);
  };

  const handleBlur = (event) => {
    setFocused(false);
    onBlur?.(event);
  };

  return (
    <Field
      label={label}
      helperText={helperText}
      error={error}
      required={required}
      disabled={disabled}
      fullWidth={fullWidth}
      htmlFor={inputId}
      describedById={describedById}
      className={className}
      labelAction={labelAction}
      footer={footer}
    >
      <div
        className={cx(styles.shell, styles[size], variant === 'prominent' && styles.prominent)}
        data-focused={focused}
        data-invalid={hasError || undefined}
        aria-disabled={disabled || undefined}
      >
        {iconLeft && <span className={styles.icon}>{iconLeft}</span>}

        <input
          id={inputId}
          className={styles.input}
          disabled={disabled}
          required={required}
          aria-invalid={hasError || undefined}
          aria-describedby={helperText || error ? describedById : undefined}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />

        {iconRight && <span className={styles.icon}>{iconRight}</span>}
      </div>
    </Field>
  );
}
