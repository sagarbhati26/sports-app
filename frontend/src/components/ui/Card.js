import styles from './Card.module.css';
import { classNames } from '@/lib/utils';

export default function Card({ 
  children, 
  className, 
  hover = false,
  header,
  footer,
  onClick
}) {
  return (
    <div 
      className={classNames(
        styles.card, 
        hover && styles.hoverable,
        onClick && styles.clickable,
        className
      )}
      onClick={onClick}
    >
      {header && <div className={styles.header}>{header}</div>}
      <div className={styles.content}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
}
