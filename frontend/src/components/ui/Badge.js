import styles from './Badge.module.css';
import { classNames } from '@/lib/utils';

export default function Badge({ children, variant = 'sport', className }) {
  return (
    <span className={classNames(styles.badge, styles[variant], className)}>
      {variant === 'live' && <span className={styles.pulse} />}
      {children}
    </span>
  );
}
