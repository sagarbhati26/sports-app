const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');

dotenv.config();

const authRoutes = require('./routes/auth');
const sportsRoutes = require('./routes/sports');
const gamesRoutes = require('./routes/games');
const oddsRoutes = require('./routes/odds');
const picksRoutes = require('./routes/picks');
const expertsRoutes = require('./routes/experts');
const articlesRoutes = require('./routes/articles');
const reviewsRoutes = require('./routes/reviews');
const marketsRoutes = require('./routes/markets');
const teamsRoutes = require('./routes/teams');
const injuriesRoutes = require('./routes/injuries');
const subscriptionRoutes = require('./routes/subscription');

const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/sports', sportsRoutes);
app.use('/api/games', gamesRoutes);
app.use('/api/odds', oddsRoutes);
app.use('/api/picks', picksRoutes);
app.use('/api/experts', expertsRoutes);
app.use('/api/articles', articlesRoutes);
app.use('/api/reviews', reviewsRoutes);
app.use('/api/markets', marketsRoutes);
app.use('/api/teams', teamsRoutes);
app.use('/api/injuries', injuriesRoutes);
app.use('/api/subscription', subscriptionRoutes);

// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
