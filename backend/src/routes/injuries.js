const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (req, res, next) => {
  try {
    const { sport } = req.query;
    let where = {};
    if (sport) {
      where.sportSlug = sport;
    }
    
    const injuries = await prisma.injuryReport.findMany({
      where,
      orderBy: { updatedAt: 'desc' }
    });
    res.json(injuries);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
