export const sports = [
  { name: 'NFL', slug: 'nfl', icon: '🏈', color: '#013369', fullName: 'National Football League' },
  { name: 'NBA', slug: 'nba', icon: '🏀', color: '#1D428A', fullName: 'National Basketball Association' },
  { name: 'MLB', slug: 'mlb', icon: '⚾', color: '#002D72', fullName: 'Major League Baseball' },
  { name: 'NHL', slug: 'nhl', icon: '🏒', color: '#000000', fullName: 'National Hockey League' },
];

export const sportsBySlug = Object.fromEntries(sports.map(s => [s.slug, s]));

export const sportTabs = [
  { name: 'Odds', path: 'odds' },
  { name: 'Picks', path: 'picks' },
  { name: 'Props', path: 'props' },
  { name: 'Futures', path: 'futures' },
  { name: 'Teams', path: 'teams' },
  { name: 'Injuries', path: 'injuries' }
];
