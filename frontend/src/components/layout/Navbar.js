'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import { sports } from '@/data/sports';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/ui/Button';

const dropdownLinks = [
  { name: 'Odds', path: 'odds' },
  { name: 'Picks', path: 'picks' },
  { name: 'Props', path: 'props' },
  { name: 'Futures', path: 'futures' },
  { name: 'Teams', path: 'teams' },
  { name: 'Injuries', path: 'injuries' }
];

const trendingLinks = [
  { name: '🔥 NFL Odds', path: '/nfl/odds' },
  { name: 'Expert Picks', path: '/picks' },
  { name: 'DraftKings Promo', path: '/promos/draftkings' },
  { name: 'NBA Props', path: '/nba/props' },
  { name: 'MLB Futures', path: '/mlb/futures' },
  { name: 'Betting Calculator', path: '/calculator' },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const dropdownTimeout = useRef(null);
  const pathname = usePathname();
  const { user } = useAuth();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleMouseEnter = (slug) => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setActiveDropdown(slug);
  };

  const handleMouseLeave = () => {
    dropdownTimeout.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <div className={styles.container}>
          <div className={styles.left}>
            <button 
              className={styles.hamburger} 
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoWhite}>ACTION</span>
              <span className={styles.logoGreen}>NETWORK</span>
            </Link>
          </div>

          <nav className={styles.desktopNav}>
            <ul className={styles.navList}>
              {sports.map((sport) => (
                <li 
                  key={sport.slug}
                  className={styles.navItem}
                  onMouseEnter={() => handleMouseEnter(sport.slug)}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link 
                    href={`/${sport.slug}`}
                    className={`${styles.navLink} ${pathname.startsWith(`/${sport.slug}`) ? styles.activeNavLink : ''}`}
                  >
                    {sport.name}
                  </Link>
                  {activeDropdown === sport.slug && (
                    <div className={styles.dropdown}>
                      <div className={styles.dropdownContent}>
                        {dropdownLinks.map((link) => (
                          <Link 
                            key={link.name} 
                            href={`/${sport.slug}/${link.path}`}
                            className={styles.dropdownLink}
                          >
                            {link.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.right}>
            <div className={`${styles.searchWrapper} ${isSearchExpanded ? styles.searchExpanded : ''}`}>
              <button 
                className={styles.searchIcon}
                onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                aria-label="Search"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {isSearchExpanded && (
                <input 
                  type="text" 
                  placeholder="Search players, teams..." 
                  className={styles.searchInput}
                  autoFocus
                />
              )}
            </div>
            
            <Button variant="primary" size="sm" className={styles.proBtn}>
              Try PRO
            </Button>
            
            <div className={styles.userMenu}>
              <button className={styles.userIcon} aria-label="User menu">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.secondaryBar}>
        <div className={styles.trendingContainer}>
          {trendingLinks.map((link, idx) => (
            <Link key={idx} href={link.path} className={styles.trendingLink}>
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`${styles.mobileDrawerWrapper} ${isMobileMenuOpen ? styles.open : ''}`}>
        <div className={styles.backdrop} onClick={() => setIsMobileMenuOpen(false)} />
        <div className={styles.mobileDrawer}>
          <div className={styles.drawerHeader}>
            <Link href="/" className={styles.logo} onClick={() => setIsMobileMenuOpen(false)}>
              <span className={styles.logoWhite}>ACTION</span>
            </Link>
            <button className={styles.closeDrawer} onClick={() => setIsMobileMenuOpen(false)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
          <div className={styles.drawerContent}>
            {sports.map((sport) => (
              <div key={sport.slug} className={styles.mobileSportGroup}>
                <Link href={`/${sport.slug}`} className={styles.mobileSportTitle}>
                  {sport.name}
                </Link>
                <div className={styles.mobileSportLinks}>
                  {dropdownLinks.map((link) => (
                    <Link key={link.name} href={`/${sport.slug}/${link.path}`} className={styles.mobileLink}>
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
