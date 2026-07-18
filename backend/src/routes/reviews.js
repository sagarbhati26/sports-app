const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (req, res, next) => {
  try {
    const sportsbooks = await prisma.sportsbook.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' }
    });
    res.json(sportsbooks);
  } catch (error) {
    next(error);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;
    const sportsbook = await prisma.sportsbook.findUnique({
      where: { slug }
    });

    if (!sportsbook) return res.status(404).json({ error: 'Sportsbook not found' });
    res.json(sportsbook);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
