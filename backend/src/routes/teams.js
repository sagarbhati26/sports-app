const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (req, res, next) => {
  try {
    const { sport } = req.query;
    let where = {};
    if (sport) {
      where.league = { sport: { slug: sport } };
    }
    
    const teams = await prisma.team.findMany({
      where,
      include: { league: true },
      orderBy: { name: 'asc' }
    });
    res.json(teams);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const team = await prisma.team.findUnique({
      where: { id },
      include: { league: true }
    });
    if (!team) return res.status(404).json({ error: 'Team not found' });
    res.json(team);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
