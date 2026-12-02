'use client';

import { useId } from 'react';
import { cx } from '@/lib/cx';
import styles from './ToggleGroup.module.scss';

/**
 * ToggleGroup — mutually exclusive filter chips, like tabs without panels.
 * Styled to UAT's year filters (.filter--primary / .filter--white).
 * Figma: ❖ Table, Filters & Badge / Filter chip and Filter group.
 *
 * @param {string} value - the currently selected value
 * @param {(value: string) => void} onChange
 * @param {Array<{value: string, label: string, icon?: Component}>} items
 * @param {'primary'|'inverse'} variant - inverse is for brand backgrounds
 * @param {string} label - visible label before the chips, e.g. "Select year:"
 */
export default function ToggleGroup({
  value,
  onChange,
  items = [],
  variant = 'primary',
  label,
  disabled = false,
  className,
  ...props
}) {
  const labelId = useId();

  return (
    <div className={cx(styles.root, className)}>
      {label && (
        <span id={labelId} className={cx(styles.label, variant === 'inverse' && styles.labelInverse)}>
          {label}
        </span>
      )}
      <div
        role="group"
        aria-labelledby={label ? labelId : undefined}
        className={cx(styles.group, styles[variant] || styles.primary)}
        {...props}
      >
        {items.map((item) => {
          const Icon = item.icon;
          const active = value === item.value;
          return (
            <button
              key={item.value}
              type="button"
              className={cx(styles.item, active && styles.active)}
              onClick={() => onChange?.(item.value)}
              disabled={disabled}
              aria-pressed={active}
            >
              {Icon && <Icon />}
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
