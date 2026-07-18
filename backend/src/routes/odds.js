const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (req, res, next) => {
  try {
    const { sport, date } = req.query;
    
    let where = {};
    if (sport) {
      where.game = { league: { sport: { slug: sport } } };
    }
    if (date) {
      const d = new Date(date);
      const nextDay = new Date(d);
      nextDay.setDate(d.getDate() + 1);
      where.game = { ...where.game, date: { gte: d, lt: nextDay } };
    }

    const odds = await prisma.oddsLine.findMany({
      where,
      include: {
        game: {
          include: {
            homeTeam: true,
            awayTeam: true
          }
        }
      },
      orderBy: { timestamp: 'desc' }
    });

    res.json(odds);
  } catch (error) {
    next(error);
  }
});

router.get('/game/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const odds = await prisma.oddsLine.findMany({
      where: { gameId: id },
      orderBy: { timestamp: 'desc' }
    });
    res.json(odds);
  } catch (error) {
    next(error);
  }
});

router.get('/futures/:sport', async (req, res, next) => {
  try {
    const { sport } = req.params;
    const futures = await prisma.futuresOdd.findMany({
      where: {
        league: { sport: { slug: sport } }
      },
      include: { league: true }
    });
    res.json(futures);
  } catch (error) {
    next(error);
  }
});

router.get('/props/:gameId', async (req, res, next) => {
  try {
    const { gameId } = req.params;
    const props = await prisma.playerProp.findMany({
      where: { gameId }
    });
    res.json(props);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
