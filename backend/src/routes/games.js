const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { paginate, paginateResponse } = require('../utils/pagination');
const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (req, res, next) => {
  try {
    const { sport, date, status, page, limit } = req.query;
    
    let where = {};
    if (sport) {
      where.league = { sport: { slug: sport } };
    }
    if (date) {
      const d = new Date(date);
      const nextDay = new Date(d);
      nextDay.setDate(d.getDate() + 1);
      where.date = { gte: d, lt: nextDay };
    }
    if (status) {
      where.status = status; // SCHEDULED, LIVE, FINAL
    }

    const { skip, take } = paginate(page, limit);
    const total = await prisma.game.count({ where });
    
    const games = await prisma.game.findMany({
      where,
      include: {
        homeTeam: true,
        awayTeam: true,
        league: true,
        oddsLines: {
          take: 1,
          orderBy: { timestamp: 'desc' }
        }
      },
      orderBy: { date: 'asc' },
      skip,
      take
    });

    res.json(paginateResponse(games, total, page, limit));
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const game = await prisma.game.findUnique({
      where: { id },
      include: {
        homeTeam: true,
        awayTeam: true,
        league: true,
        season: true,
        oddsLines: {
          orderBy: { timestamp: 'desc' }
        },
        playerProps: true,
        injuries: true
      }
    });

    if (!game) return res.status(404).json({ error: 'Game not found' });
    res.json(game);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
