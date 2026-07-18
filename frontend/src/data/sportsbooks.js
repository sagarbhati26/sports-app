export const sportsbooks = [
  { id: 'draftkings', name: 'DraftKings', slug: 'draftkings', shortName: 'DK', color: '#53A828', logo: '/sportsbooks/draftkings.png' },
  { id: 'fanduel', name: 'FanDuel', slug: 'fanduel', shortName: 'FD', color: '#1377C8', logo: '/sportsbooks/fanduel.png' },
  { id: 'betmgm', name: 'BetMGM', slug: 'betmgm', shortName: 'MGM', color: '#D0A85C', logo: '/sportsbooks/betmgm.png' },
  { id: 'caesars', name: 'Caesars', slug: 'caesars', shortName: 'CZR', color: '#000000', logo: '/sportsbooks/caesars.png' }
];

export const sportsbooksById = Object.fromEntries(sportsbooks.map(sb => [sb.id, sb]));
