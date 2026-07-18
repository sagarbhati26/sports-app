const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (req, res, next) => {
  try {
    const experts = await prisma.expert.findMany({
      include: {
        user: { select: { name: true, avatar: true } }
      },
      orderBy: { roi: 'desc' }
    });
    res.json(experts);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const expert = await prisma.expert.findUnique({
      where: { id },
      include: {
        user: { 
          include: {
            picks: {
              orderBy: { createdAt: 'desc' },
              take: 10,
              include: { game: { include: { homeTeam: true, awayTeam: true } } }
            }
          }
        }
      }
    });

    if (!expert) return res.status(404).json({ error: 'Expert not found' });
    res.json(expert);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
