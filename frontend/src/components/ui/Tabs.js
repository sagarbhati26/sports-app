import styles from './Tabs.module.css';
import { classNames } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Tabs({ tabs, basePath, className }) {
  const pathname = usePathname();

  return (
    <div className={classNames(styles.container, className)}>
      <nav className={styles.nav} aria-label="Tabs">
        {tabs.map((tab) => {
          const href = `${basePath}/${tab.path}`;
          const isActive = pathname === href || pathname?.startsWith(`${href}/`);
          
          return (
            <Link
              key={tab.name}
              href={href}
              className={classNames(
                styles.tab,
                isActive ? styles.active : styles.inactive
              )}
            >
              {tab.name}
              {isActive && <span className={styles.indicator} layoutId="tab-indicator" />}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
