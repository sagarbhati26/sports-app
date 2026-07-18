import styles from './Skeleton.module.css';
import { classNames } from '@/lib/utils';

export default function Skeleton({ 
  variant = 'line', 
  className,
  style
}) {
  return (
    <div 
      className={classNames(styles.skeleton, styles[variant], className)} 
      style={style}
    />
  );
}
