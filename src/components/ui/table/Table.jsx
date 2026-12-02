'use client';

import { useCallback, useState } from 'react';
import { SortIcon, SortAscIcon, SortDescIcon } from '@/components/icons';
import { cx } from '@/lib/cx';
import styles from './Table.module.scss';

/**
 * Table — styled to UAT's .table--white (My Bills, Letters, Payments).
 * Figma: ❖ Table, Filters & Badge / Table / Bills.
 *
 * @param {Array<{key, label, sortable?, emphasis?, align?, hideLabel?, render?}>} columns
 *        emphasis: bold cell text; align: 'right' for actions;
 *        hideLabel: keep the header for screen readers only
 * @param {Array<Object>} data - each row keyed by column.key; `unread: true`
 *        adds UAT's pink dot and an "Unread" note for screen readers
 * @param {React.ReactNode} toolbar - content above the header, e.g. the
 *        year ToggleGroup
 * @param {string} unreadLabel - screen reader text for the unread dot
 * @param {boolean} striped
 * @param {boolean} hoverable
 */
export default function Table({
  columns = [],
  data = [],
  striped = false,
  hoverable = false,
  toolbar,
  unreadLabel = 'Unread',
  className,
  ...props
}) {
  const [sort, setSort] = useState({ key: null, dir: 'asc' });

  const handleSort = useCallback((key) => {
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' }
        : { key, dir: 'asc' },
    );
  }, []);

  const sorted = sort.key
    ? [...data].sort((a, b) => {
        const aVal = a[sort.key] ?? '';
        const bVal = b[sort.key] ?? '';
        const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
        return sort.dir === 'asc' ? cmp : -cmp;
      })
    : data;

  const SortIndicator = ({ colKey }) => {
    if (sort.key !== colKey) return <SortIcon size="0.75rem" />;
    return sort.dir === 'asc' ? <SortAscIcon size="0.75rem" /> : <SortDescIcon size="0.75rem" />;
  };

  return (
    <div className={cx(styles.wrap, className)} {...props}>
      {toolbar && <div className={styles.toolbar}>{toolbar}</div>}
      <table className={styles.table}>
        <thead className={styles.head}>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cx(
                  styles.headerCell,
                  col.sortable && styles.sortable,
                  col.align === 'right' && styles.right,
                )}
                onClick={col.sortable ? () => handleSort(col.key) : undefined}
              >
                {col.hideLabel ? <span className={styles.srOnly}>{col.label}</span> : col.label}
                {col.sortable && <SortIndicator colKey={col.key} />}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, i) => (
            <tr
              key={row.id ?? i}
              className={cx(styles.row, striped && styles.striped, hoverable && styles.hoverable)}
            >
              {columns.map((col, c) => (
                <td
                  key={col.key}
                  className={cx(
                    styles.cell,
                    col.emphasis && styles.emphasis,
                    col.align === 'right' && styles.right,
                  )}
                >
                  {c === 0 && row.unread && (
                    <>
                      <span className={styles.unread} aria-hidden="true" />
                      <span className={styles.srOnly}>{unreadLabel} </span>
                    </>
                  )}
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
