const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { paginate, paginateResponse } = require('../utils/pagination');
const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (req, res, next) => {
  try {
    const { sport, page, limit } = req.query;
    
    let where = { isPublished: true };
    if (sport) {
      where.sport = { slug: sport };
    }

    const { skip, take } = paginate(page, limit);
    const total = await prisma.article.count({ where });
    
    const articles = await prisma.article.findMany({
      where,
      include: {
        author: { select: { name: true, avatar: true } },
        sport: true
      },
      orderBy: { publishedAt: 'desc' },
      skip,
      take
    });

    res.json(paginateResponse(articles, total, page, limit));
  } catch (error) {
    next(error);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;
    const article = await prisma.article.findUnique({
      where: { slug },
      include: {
        author: { select: { name: true, avatar: true, expert: true } },
        sport: true
      }
    });

    if (!article) return res.status(404).json({ error: 'Article not found' });
    res.json(article);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
