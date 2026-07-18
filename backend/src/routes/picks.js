const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { paginate, paginateResponse } = require('../utils/pagination');
const { verifyToken } = require('../utils/jwt');
const router = express.Router();
const prisma = new PrismaClient();

// Optional auth to check PRO status
const optionalAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);
    if (decoded) {
      const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
      req.user = user;
    }
  }
  next();
};

router.get('/', optionalAuth, async (req, res, next) => {
  try {
    const { sport, type, expert, page, limit } = req.query;
    
    let where = {};
    if (sport) where.sportSlug = sport;
    if (type) where.pickType = type;
    if (expert) where.user = { expert: { id: expert } };

    const { skip, take } = paginate(page, limit);
    const total = await prisma.pick.count({ where });

    let picks = await prisma.pick.findMany({
      where,
      include: {
        user: { include: { expert: true } },
        game: { include: { homeTeam: true, awayTeam: true } }
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take
    });

    const isProUser = req.user && req.user.plan === 'PRO';

    picks = picks.map(pick => {
      if (pick.isPro && !isProUser) {
        pick.analysis = pick.analysis ? pick.analysis.substring(0, 50) + '... (Subscribe to PRO for full analysis)' : null;
      }
      return pick;
    });

    res.json(paginateResponse(picks, total, page, limit));
  } catch (error) {
    next(error);
  }
});

router.get('/:id', optionalAuth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const pick = await prisma.pick.findUnique({
      where: { id },
      include: {
        user: { include: { expert: true } },
        game: { include: { homeTeam: true, awayTeam: true } }
      }
    });

    if (!pick) return res.status(404).json({ error: 'Pick not found' });

    const isProUser = req.user && req.user.plan === 'PRO';
    if (pick.isPro && !isProUser) {
      pick.analysis = pick.analysis ? pick.analysis.substring(0, 50) + '... (Subscribe to PRO for full analysis)' : null;
    }

    res.json(pick);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
