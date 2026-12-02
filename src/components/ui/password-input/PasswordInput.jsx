'use client';

import { useId, useState } from 'react';
import Input from '@/components/ui/input';
import { EyeIcon, EyeOffIcon, LockOutlineIcon } from '@/components/icons';
import styles from './PasswordInput.module.scss';

/**
 * PasswordInput — Input with a padlock icon and a Show / Hide toggle at the
 * end of the label row, from the One Account UAT login. Figma: Input / Password.
 *
 * Takes every Input prop (label, helperText, error, size, footer, ...).
 *
 * @param {string} showLabel - toggle text while the password is hidden
 * @param {string} hideLabel - toggle text while the password is shown
 */
export default function PasswordInput({
  id,
  label = 'Password:',
  showLabel = 'Show',
  hideLabel = 'Hide',
  disabled = false,
  ...props
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const [visible, setVisible] = useState(false);

  const toggle = (
    <button
      type="button"
      className={styles.toggle}
      onClick={() => setVisible((v) => !v)}
      aria-controls={inputId}
      aria-pressed={visible}
      disabled={disabled}
    >
      {visible ? <EyeOffIcon /> : <EyeIcon />}
      <span>{visible ? hideLabel : showLabel}</span>
      <span className={styles.srOnly}> password</span>
    </button>
  );

  return (
    <Input
      id={inputId}
      label={label}
      type={visible ? 'text' : 'password'}
      autoComplete="current-password"
      iconLeft={<LockOutlineIcon />}
      labelAction={toggle}
      disabled={disabled}
      {...props}
    />
  );
}
