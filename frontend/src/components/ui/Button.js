import styles from './Button.module.css';
import { classNames } from '@/lib/utils';

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  isLoading, 
  disabled, 
  ...props 
}) {
  return (
    <button
      className={classNames(
        styles.button,
        styles[variant],
        styles[size],
        isLoading && styles.loading,
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <span className={styles.spinner}>
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeDasharray="32" />
          </svg>
        </span>
      )}
      <span className={classNames(styles.content, isLoading && styles.hidden)}>
        {children}
      </span>
    </button>
  );
}
