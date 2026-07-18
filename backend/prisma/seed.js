const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const NFL_TEAMS = [
  { name: 'Cardinals', city: 'Arizona', abbr: 'ARI', conf: 'NFC', div: 'West', c1: '#97233F' },
  { name: 'Falcons', city: 'Atlanta', abbr: 'ATL', conf: 'NFC', div: 'South', c1: '#A71930' },
  { name: 'Ravens', city: 'Baltimore', abbr: 'BAL', conf: 'AFC', div: 'North', c1: '#241773' },
  { name: 'Bills', city: 'Buffalo', abbr: 'BUF', conf: 'AFC', div: 'East', c1: '#00338D' },
  { name: 'Panthers', city: 'Carolina', abbr: 'CAR', conf: 'NFC', div: 'South', c1: '#0085CA' },
  { name: 'Bears', city: 'Chicago', abbr: 'CHI', conf: 'NFC', div: 'North', c1: '#0B162A' },
  { name: 'Bengals', city: 'Cincinnati', abbr: 'CIN', conf: 'AFC', div: 'North', c1: '#FB4F14' },
  { name: 'Browns', city: 'Cleveland', abbr: 'CLE', conf: 'AFC', div: 'North', c1: '#311D00' },
  { name: 'Cowboys', city: 'Dallas', abbr: 'DAL', conf: 'NFC', div: 'East', c1: '#003594' },
  { name: 'Broncos', city: 'Denver', abbr: 'DEN', conf: 'AFC', div: 'West', c1: '#FB4F14' },
  { name: 'Lions', city: 'Detroit', abbr: 'DET', conf: 'NFC', div: 'North', c1: '#0076B6' },
  { name: 'Packers', city: 'Green Bay', abbr: 'GB', conf: 'NFC', div: 'North', c1: '#203731' },
  { name: 'Texans', city: 'Houston', abbr: 'HOU', conf: 'AFC', div: 'South', c1: '#03202F' },
  { name: 'Colts', city: 'Indianapolis', abbr: 'IND', conf: 'AFC', div: 'South', c1: '#002C5F' },
  { name: 'Jaguars', city: 'Jacksonville', abbr: 'JAX', conf: 'AFC', div: 'South', c1: '#006778' },
  { name: 'Chiefs', city: 'Kansas City', abbr: 'KC', conf: 'AFC', div: 'West', c1: '#E31837' },
  { name: 'Raiders', city: 'Las Vegas', abbr: 'LV', conf: 'AFC', div: 'West', c1: '#000000' },
  { name: 'Chargers', city: 'Los Angeles', abbr: 'LAC', conf: 'AFC', div: 'West', c1: '#0080C6' },
  { name: 'Rams', city: 'Los Angeles', abbr: 'LAR', conf: 'NFC', div: 'West', c1: '#003594' },
  { name: 'Dolphins', city: 'Miami', abbr: 'MIA', conf: 'AFC', div: 'East', c1: '#008E97' },
  { name: 'Vikings', city: 'Minnesota', abbr: 'MIN', conf: 'NFC', div: 'North', c1: '#4F2683' },
  { name: 'Patriots', city: 'New England', abbr: 'NE', conf: 'AFC', div: 'East', c1: '#002244' },
  { name: 'Saints', city: 'New Orleans', abbr: 'NO', conf: 'NFC', div: 'South', c1: '#D3BC8D' },
  { name: 'Giants', city: 'New York', abbr: 'NYG', conf: 'NFC', div: 'East', c1: '#0B2265' },
  { name: 'Jets', city: 'New York', abbr: 'NYJ', conf: 'AFC', div: 'East', c1: '#125740' },
  { name: 'Eagles', city: 'Philadelphia', abbr: 'PHI', conf: 'NFC', div: 'East', c1: '#004C54' },
  { name: 'Steelers', city: 'Pittsburgh', abbr: 'PIT', conf: 'AFC', div: 'North', c1: '#FFB612' },
  { name: '49ers', city: 'San Francisco', abbr: 'SF', conf: 'NFC', div: 'West', c1: '#AA0000' },
  { name: 'Seahawks', city: 'Seattle', abbr: 'SEA', conf: 'NFC', div: 'West', c1: '#002244' },
  { name: 'Buccaneers', city: 'Tampa Bay', abbr: 'TB', conf: 'NFC', div: 'South', c1: '#D50A0A' },
  { name: 'Titans', city: 'Tennessee', abbr: 'TEN', conf: 'AFC', div: 'South', c1: '#0C2340' },
  { name: 'Commanders', city: 'Washington', abbr: 'WAS', conf: 'NFC', div: 'East', c1: '#5A1414' },
];

const NBA_TEAMS = [
  { name: 'Hawks', city: 'Atlanta', abbr: 'ATL', conf: 'East', div: 'Southeast' },
  { name: 'Celtics', city: 'Boston', abbr: 'BOS', conf: 'East', div: 'Atlantic' },
  { name: 'Nets', city: 'Brooklyn', abbr: 'BKN', conf: 'East', div: 'Atlantic' },
  { name: 'Hornets', city: 'Charlotte', abbr: 'CHA', conf: 'East', div: 'Southeast' },
  { name: 'Bulls', city: 'Chicago', abbr: 'CHI', conf: 'East', div: 'Central' },
  { name: 'Cavaliers', city: 'Cleveland', abbr: 'CLE', conf: 'East', div: 'Central' },
  { name: 'Mavericks', city: 'Dallas', abbr: 'DAL', conf: 'West', div: 'Southwest' },
  { name: 'Nuggets', city: 'Denver', abbr: 'DEN', conf: 'West', div: 'Northwest' },
  { name: 'Pistons', city: 'Detroit', abbr: 'DET', conf: 'East', div: 'Central' },
  { name: 'Warriors', city: 'Golden State', abbr: 'GSW', conf: 'West', div: 'Pacific' },
  { name: 'Rockets', city: 'Houston', abbr: 'HOU', conf: 'West', div: 'Southwest' },
  { name: 'Pacers', city: 'Indiana', abbr: 'IND', conf: 'East', div: 'Central' },
  { name: 'Clippers', city: 'LA', abbr: 'LAC', conf: 'West', div: 'Pacific' },
  { name: 'Lakers', city: 'Los Angeles', abbr: 'LAL', conf: 'West', div: 'Pacific' },
  { name: 'Grizzlies', city: 'Memphis', abbr: 'MEM', conf: 'West', div: 'Southwest' },
  { name: 'Heat', city: 'Miami', abbr: 'MIA', conf: 'East', div: 'Southeast' },
  { name: 'Bucks', city: 'Milwaukee', abbr: 'MIL', conf: 'East', div: 'Central' },
  { name: 'Timberwolves', city: 'Minnesota', abbr: 'MIN', conf: 'West', div: 'Northwest' },
  { name: 'Pelicans', city: 'New Orleans', abbr: 'NOP', conf: 'West', div: 'Southwest' },
  { name: 'Knicks', city: 'New York', abbr: 'NYK', conf: 'East', div: 'Atlantic' },
  { name: 'Thunder', city: 'Oklahoma City', abbr: 'OKC', conf: 'West', div: 'Northwest' },
  { name: 'Magic', city: 'Orlando', abbr: 'ORL', conf: 'East', div: 'Southeast' },
  { name: '76ers', city: 'Philadelphia', abbr: 'PHI', conf: 'East', div: 'Atlantic' },
  { name: 'Suns', city: 'Phoenix', abbr: 'PHX', conf: 'West', div: 'Pacific' },
  { name: 'Trail Blazers', city: 'Portland', abbr: 'POR', conf: 'West', div: 'Northwest' },
  { name: 'Kings', city: 'Sacramento', abbr: 'SAC', conf: 'West', div: 'Pacific' },
  { name: 'Spurs', city: 'San Antonio', abbr: 'SAS', conf: 'West', div: 'Southwest' },
  { name: 'Raptors', city: 'Toronto', abbr: 'TOR', conf: 'East', div: 'Atlantic' },
  { name: 'Jazz', city: 'Utah', abbr: 'UTA', conf: 'West', div: 'Northwest' },
  { name: 'Wizards', city: 'Washington', abbr: 'WAS', conf: 'East', div: 'Southeast' },
];

const MLB_TEAMS = [
  { name: 'Diamondbacks', city: 'Arizona', abbr: 'ARI', conf: 'NL', div: 'West' },
  { name: 'Braves', city: 'Atlanta', abbr: 'ATL', conf: 'NL', div: 'East' },
  { name: 'Orioles', city: 'Baltimore', abbr: 'BAL', conf: 'AL', div: 'East' },
  { name: 'Red Sox', city: 'Boston', abbr: 'BOS', conf: 'AL', div: 'East' },
  { name: 'Cubs', city: 'Chicago', abbr: 'CHC', conf: 'NL', div: 'Central' },
  { name: 'White Sox', city: 'Chicago', abbr: 'CWS', conf: 'AL', div: 'Central' },
  { name: 'Reds', city: 'Cincinnati', abbr: 'CIN', conf: 'NL', div: 'Central' },
  { name: 'Guardians', city: 'Cleveland', abbr: 'CLE', conf: 'AL', div: 'Central' },
  { name: 'Rockies', city: 'Colorado', abbr: 'COL', conf: 'NL', div: 'West' },
  { name: 'Tigers', city: 'Detroit', abbr: 'DET', conf: 'AL', div: 'Central' },
  { name: 'Astros', city: 'Houston', abbr: 'HOU', conf: 'AL', div: 'West' },
  { name: 'Royals', city: 'Kansas City', abbr: 'KC', conf: 'AL', div: 'Central' },
  { name: 'Angels', city: 'Los Angeles', abbr: 'LAA', conf: 'AL', div: 'West' },
  { name: 'Dodgers', city: 'Los Angeles', abbr: 'LAD', conf: 'NL', div: 'West' },
  { name: 'Marlins', city: 'Miami', abbr: 'MIA', conf: 'NL', div: 'East' },
  { name: 'Brewers', city: 'Milwaukee', abbr: 'MIL', conf: 'NL', div: 'Central' },
  { name: 'Twins', city: 'Minnesota', abbr: 'MIN', conf: 'AL', div: 'Central' },
  { name: 'Mets', city: 'New York', abbr: 'NYM', conf: 'NL', div: 'East' },
  { name: 'Yankees', city: 'New York', abbr: 'NYY', conf: 'AL', div: 'East' },
  { name: 'Athletics', city: 'Oakland', abbr: 'OAK', conf: 'AL', div: 'West' },
  { name: 'Phillies', city: 'Philadelphia', abbr: 'PHI', conf: 'NL', div: 'East' },
  { name: 'Pirates', city: 'Pittsburgh', abbr: 'PIT', conf: 'NL', div: 'Central' },
  { name: 'Padres', city: 'San Diego', abbr: 'SD', conf: 'NL', div: 'West' },
  { name: 'Giants', city: 'San Francisco', abbr: 'SF', conf: 'NL', div: 'West' },
  { name: 'Mariners', city: 'Seattle', abbr: 'SEA', conf: 'AL', div: 'West' },
  { name: 'Cardinals', city: 'St. Louis', abbr: 'STL', conf: 'NL', div: 'Central' },
  { name: 'Rays', city: 'Tampa Bay', abbr: 'TB', conf: 'AL', div: 'East' },
  { name: 'Rangers', city: 'Texas', abbr: 'TEX', conf: 'AL', div: 'West' },
  { name: 'Blue Jays', city: 'Toronto', abbr: 'TOR', conf: 'AL', div: 'East' },
  { name: 'Nationals', city: 'Washington', abbr: 'WAS', conf: 'NL', div: 'East' },
];

const NHL_TEAMS = [
  { name: 'Ducks', city: 'Anaheim', abbr: 'ANA', conf: 'West', div: 'Pacific' },
  { name: 'Bruins', city: 'Boston', abbr: 'BOS', conf: 'East', div: 'Atlantic' },
  { name: 'Sabres', city: 'Buffalo', abbr: 'BUF', conf: 'East', div: 'Atlantic' },
  { name: 'Flames', city: 'Calgary', abbr: 'CGY', conf: 'West', div: 'Pacific' },
  { name: 'Hurricanes', city: 'Carolina', abbr: 'CAR', conf: 'East', div: 'Metropolitan' },
  { name: 'Blackhawks', city: 'Chicago', abbr: 'CHI', conf: 'West', div: 'Central' },
  { name: 'Avalanche', city: 'Colorado', abbr: 'COL', conf: 'West', div: 'Central' },
  { name: 'Blue Jackets', city: 'Columbus', abbr: 'CBJ', conf: 'East', div: 'Metropolitan' },
  { name: 'Stars', city: 'Dallas', abbr: 'DAL', conf: 'West', div: 'Central' },
  { name: 'Red Wings', city: 'Detroit', abbr: 'DET', conf: 'East', div: 'Atlantic' },
  { name: 'Oilers', city: 'Edmonton', abbr: 'EDM', conf: 'West', div: 'Pacific' },
  { name: 'Panthers', city: 'Florida', abbr: 'FLA', conf: 'East', div: 'Atlantic' },
  { name: 'Kings', city: 'Los Angeles', abbr: 'LAK', conf: 'West', div: 'Pacific' },
  { name: 'Wild', city: 'Minnesota', abbr: 'MIN', conf: 'West', div: 'Central' },
  { name: 'Canadiens', city: 'Montreal', abbr: 'MTL', conf: 'East', div: 'Atlantic' },
  { name: 'Predators', city: 'Nashville', abbr: 'NSH', conf: 'West', div: 'Central' },
  { name: 'Devils', city: 'New Jersey', abbr: 'NJD', conf: 'East', div: 'Metropolitan' },
  { name: 'Islanders', city: 'New York', abbr: 'NYI', conf: 'East', div: 'Metropolitan' },
  { name: 'Rangers', city: 'New York', abbr: 'NYR', conf: 'East', div: 'Metropolitan' },
  { name: 'Senators', city: 'Ottawa', abbr: 'OTT', conf: 'East', div: 'Atlantic' },
  { name: 'Flyers', city: 'Philadelphia', abbr: 'PHI', conf: 'East', div: 'Metropolitan' },
  { name: 'Penguins', city: 'Pittsburgh', abbr: 'PIT', conf: 'East', div: 'Metropolitan' },
  { name: 'Sharks', city: 'San Jose', abbr: 'SJS', conf: 'West', div: 'Pacific' },
  { name: 'Kraken', city: 'Seattle', abbr: 'SEA', conf: 'West', div: 'Pacific' },
  { name: 'Blues', city: 'St. Louis', abbr: 'STL', conf: 'West', div: 'Central' },
  { name: 'Lightning', city: 'Tampa Bay', abbr: 'TBL', conf: 'East', div: 'Atlantic' },
  { name: 'Maple Leafs', city: 'Toronto', abbr: 'TOR', conf: 'East', div: 'Atlantic' },
  { name: 'Canucks', city: 'Vancouver', abbr: 'VAN', conf: 'West', div: 'Pacific' },
  { name: 'Golden Knights', city: 'Vegas', abbr: 'VGK', conf: 'West', div: 'Pacific' },
  { name: 'Capitals', city: 'Washington', abbr: 'WSH', conf: 'East', div: 'Metropolitan' },
  { name: 'Jets', city: 'Winnipeg', abbr: 'WPG', conf: 'West', div: 'Central' },
  { name: 'Hockey Club', city: 'Utah', abbr: 'UTA', conf: 'West', div: 'Central' },
];

const SPORTSBOOKS = [
  'DraftKings', 'FanDuel', 'BetMGM', 'Caesars', 'PointsBet', 'BetRivers',
  'Bet365', 'WynnBET', 'Unibet', 'FOX Bet', 'BetParx', 'Hard Rock', 'Fanatics', 'ESPN BET', 'Tipico'
];

const EXPERT_NAMES = [
  'John Smith', 'Sarah Jenkins', 'Mike Sharp', 'David Bettor', 'Elena Pro',
  'Sam Action', 'Tom Picks', 'Rachel Win', 'Chris Cover', 'Alex Spread'
];

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomChoice = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomOdds = () => {
  const isFav = Math.random() > 0.5;
  return isFav ? randomInt(-300, -110) : randomInt(100, 280);
};

async function main() {
  console.log('Cleaning database...');
  await prisma.injuryReport.deleteMany({});
  await prisma.predictionMarket.deleteMany({});
  await prisma.sportsbook.deleteMany({});
  await prisma.pick.deleteMany({});
  await prisma.expert.deleteMany({});
  await prisma.article.deleteMany({});
  await prisma.subscription.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.playerProp.deleteMany({});
  await prisma.oddsLine.deleteMany({});
  await prisma.futuresOdd.deleteMany({});
  await prisma.game.deleteMany({});
  await prisma.team.deleteMany({});
  await prisma.season.deleteMany({});
  await prisma.league.deleteMany({});
  await prisma.sport.deleteMany({});

  console.log('Creating Sports and Leagues...');
  const sportsData = [
    { name: 'Football', slug: 'nfl', icon: '🏈' },
    { name: 'Basketball', slug: 'nba', icon: '🏀' },
    { name: 'Baseball', slug: 'mlb', icon: '⚾' },
    { name: 'Hockey', slug: 'nhl', icon: '🏒' }
  ];

  const dbSports = {};
  const dbLeagues = {};

  for (const s of sportsData) {
    const sport = await prisma.sport.create({ data: s });
    dbSports[s.slug] = sport;
    
    const league = await prisma.league.create({
      data: {
        name: s.slug.toUpperCase(),
        slug: s.slug,
        sportId: sport.id
      }
    });
    dbLeagues[s.slug] = league;

    await prisma.season.create({
      data: {
        year: 2024,
        startDate: new Date(),
        endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
        isCurrent: true,
        leagueId: league.id
      }
    });
  }

  console.log('Creating Teams...');
  const createTeams = async (teams, leagueId) => {
    return Promise.all(teams.map(t => prisma.team.create({
      data: {
        name: t.name, abbreviation: t.abbr, city: t.city,
        conference: t.conf, division: t.div, primaryColor: t.c1,
        leagueId
      }
    })));
  };

  const nflTeams = await createTeams(NFL_TEAMS, dbLeagues['nfl'].id);
  const nbaTeams = await createTeams(NBA_TEAMS, dbLeagues['nba'].id);
  const mlbTeams = await createTeams(MLB_TEAMS, dbLeagues['mlb'].id);
  const nhlTeams = await createTeams(NHL_TEAMS, dbLeagues['nhl'].id);

  console.log('Creating Users & Experts...');
  const hash = await bcrypt.hash('password123', 10);
  const dbUsers = [];
  const dbExperts = [];
  for (let i = 0; i < 10; i++) {
    const user = await prisma.user.create({
      data: {
        email: `expert${i}@example.com`,
        name: EXPERT_NAMES[i],
        passwordHash: hash,
        role: 'PRO',
        plan: 'PRO'
      }
    });
    dbUsers.push(user);

    const expert = await prisma.expert.create({
      data: {
        userId: user.id,
        displayName: EXPERT_NAMES[i],
        bio: 'Professional sports bettor and analyst.',
        sport: randomChoice(['nfl', 'nba', 'mlb', 'nhl']),
        totalPicks: randomInt(100, 500),
        wins: randomInt(60, 300),
        losses: randomInt(40, 200),
        roi: (Math.random() * 15).toFixed(2) * 1,
        isVerified: true
      }
    });
    dbExperts.push(expert);
  }

  console.log('Creating Sportsbooks...');
  for (let i = 0; i < 15; i++) {
    await prisma.sportsbook.create({
      data: {
        name: SPORTSBOOKS[i],
        slug: SPORTSBOOKS[i].toLowerCase().replace(/\s+/g, '-'),
        rating: 3.5 + Math.random() * 1.5,
        bonusAmount: `Up to $${randomInt(1, 10) * 100}`,
        sortOrder: i
      }
    });
  }

  console.log('Creating Games, Odds, and Props...');
  const gamesList = [];
  const createGamesForLeague = async (teams, slug, spreadMax, totalMin, totalMax) => {
    for (let i = 0; i < 20; i++) {
      const home = randomChoice(teams);
      let away = randomChoice(teams);
      while(away.id === home.id) away = randomChoice(teams);

      const d = new Date();
      d.setDate(d.getDate() + randomInt(-3, 7)); // past and future games
      
      const isPast = d < new Date();
      
      const game = await prisma.game.create({
        data: {
          date: d,
          status: isPast ? 'FINAL' : (Math.random() > 0.8 ? 'LIVE' : 'SCHEDULED'),
          homeScore: isPast ? randomInt(10, 30) : null,
          awayScore: isPast ? randomInt(10, 30) : null,
          homeTeamId: home.id,
          awayTeamId: away.id,
          leagueId: dbLeagues[slug].id
        }
      });
      gamesList.push({ game, home, away, slug });

      // 6 sportsbooks lines
      for (let j = 0; j < 6; j++) {
        const spread = (Math.random() * spreadMax).toFixed(1) * 1;
        await prisma.oddsLine.create({
          data: {
            gameId: game.id,
            sportsbook: SPORTSBOOKS[j],
            homeSpread: -spread,
            awaySpread: spread,
            homeML: randomOdds(),
            awayML: randomOdds(),
            total: totalMin + Math.random() * (totalMax - totalMin),
            overOdds: -110,
            underOdds: -110
          }
        });
      }

      // Player Props
      for(let p=0; p<3; p++) {
        await prisma.playerProp.create({
          data: {
            gameId: game.id,
            playerName: `Player ${randomInt(1, 99)}`,
            playerTeam: home.name,
            market: 'Points/Goals/Runs/Yards',
            line: randomInt(1, 50) + 0.5,
            overOdds: -110,
            underOdds: -110,
            sportsbook: 'DraftKings'
          }
        });
      }
    }
  };

  await createGamesForLeague(nflTeams, 'nfl', 14, 38, 56);
  await createGamesForLeague(nbaTeams, 'nba', 15, 210, 240);
  await createGamesForLeague(mlbTeams, 'mlb', 3, 7, 10);
  await createGamesForLeague(nhlTeams, 'nhl', 2, 5, 7);

  console.log('Creating Picks...');
  for (let i = 0; i < 85; i++) {
    const gData = randomChoice(gamesList);
    await prisma.pick.create({
      data: {
        userId: randomChoice(dbUsers).id,
        gameId: gData.game.id,
        pickType: 'SPREAD',
        selection: `${gData.home.name} -3.5`,
        odds: -110,
        analysis: 'This is a detailed analysis of the pick. The home team has a massive advantage in this matchup due to recent offensive metrics.',
        confidence: randomInt(1, 5),
        isPro: Math.random() > 0.5,
        sportSlug: gData.slug,
        result: gData.game.status === 'FINAL' ? randomChoice(['WIN', 'LOSS']) : 'PENDING'
      }
    });
  }

  console.log('Creating Articles...');
  for (let i = 0; i < 25; i++) {
    await prisma.article.create({
      data: {
        title: `Expert Betting Preview ${i}`,
        slug: `expert-preview-${i}`,
        content: 'This is the full content of the article discussing major betting trends...',
        authorId: randomChoice(dbUsers).id,
        category: randomChoice(['analysis', 'news', 'preview'])
      }
    });
  }

  console.log('Creating Prediction Markets...');
  for (let i = 0; i < 35; i++) {
    await prisma.predictionMarket.create({
      data: {
        question: `Will Event ${i} happen before 2025?`,
        category: randomChoice(['Sports', 'Politics', 'Entertainment']),
        yesPrice: Math.random(),
        noPrice: Math.random(),
        volume: randomInt(1000, 50000),
        isTrending: Math.random() > 0.8
      }
    });
  }

  console.log('Creating Injury Reports...');
  for (let i = 0; i < 45; i++) {
    await prisma.injuryReport.create({
      data: {
        playerName: `Injured Player ${i}`,
        team: randomChoice(nflTeams).name,
        position: 'WR',
        status: randomChoice(['Out', 'Doubtful', 'Questionable', 'Probable', 'Day-to-Day']),
        sportSlug: randomChoice(['nfl', 'nba', 'mlb', 'nhl'])
      }
    });
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
