const express = require('express');
const { PrismaClient } = require('@prisma/client');
const auth = require('../middleware/auth');
const router = express.Router();
const prisma = new PrismaClient();

router.post('/upgrade', auth, async (req, res, next) => {
  try {
    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: { plan: 'PRO' }
    });
    
    await prisma.subscription.upsert({
      where: { userId: req.user.id },
      update: { plan: 'PRO', status: 'active' },
      create: { userId: req.user.id, plan: 'PRO', status: 'active' }
    });

    res.json({ message: 'Upgraded to PRO successfully', user: { id: updatedUser.id, plan: updatedUser.plan } });
  } catch (error) {
    next(error);
  }
});

router.post('/cancel', auth, async (req, res, next) => {
  try {
    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: { plan: 'FREE' }
    });
    
    await prisma.subscription.update({
      where: { userId: req.user.id },
      data: { plan: 'FREE', status: 'cancelled' }
    });

    res.json({ message: 'Subscription cancelled', user: { id: updatedUser.id, plan: updatedUser.plan } });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
