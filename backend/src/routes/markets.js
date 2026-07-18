const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (req, res, next) => {
  try {
    const { category, trending } = req.query;
    
    let where = {};
    if (category) where.category = category;
    if (trending === 'true') where.isTrending = true;

    const markets = await prisma.predictionMarket.findMany({
      where,
      orderBy: { createdAt: 'desc' }
    });
    res.json(markets);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
