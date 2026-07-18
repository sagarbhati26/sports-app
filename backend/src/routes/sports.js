const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (req, res, next) => {
  try {
    const sports = await prisma.sport.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
      include: { leagues: true }
    });
    res.json(sports);
  } catch (error) {
    next(error);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;
    const sport = await prisma.sport.findUnique({
      where: { slug },
      include: {
        leagues: {
          include: {
            _count: {
              select: { teams: true, games: true }
            }
          }
        }
      }
    });

    if (!sport) return res.status(404).json({ error: 'Sport not found' });
    res.json(sport);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
