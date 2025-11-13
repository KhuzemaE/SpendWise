const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');

// Import Models
const Transaction = require('../models/Transaction');
const Goal = require('../models/Goal');
const Subscription = require('../models/Subscription');

// --- TRANSACTION ROUTES ---

// GET all transactions for logged-in user
router.get('/transactions', protect, async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id }).sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new transaction
router.post('/transactions', protect, async (req, res) => {
  try {
    const transaction = new Transaction({
      user: req.user._id,
      amount: req.body.amount,
      type: req.body.type,
      category: req.body.category,
      date: req.body.date,
      notes: req.body.notes,
    });
    const newTransaction = await transaction.save();
    res.status(201).json(newTransaction);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a transaction
router.delete('/transactions/:id', protect, async (req, res) => {
  try {
    const transaction = await Transaction.findOne({ _id: req.params.id, user: req.user._id });
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });

    await transaction.deleteOne();
    res.json({ message: 'Deleted Transaction' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// --- GOAL ROUTES ---

router.get('/goals', protect, async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(goals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/goals', protect, async (req, res) => {
  try {
    const goal = new Goal({
      user: req.user._id,
      name: req.body.name,
      targetAmount: req.body.targetAmount,
      savedAmount: 0,
    });
    const newGoal = await goal.save();
    res.status(201).json(newGoal);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/goals/:id', protect, async (req, res) => {
  try {
    const goal = await Goal.findOne({ _id: req.params.id, user: req.user._id });
    if (!goal) return res.status(404).json({ message: 'Goal not found' });

    await goal.deleteOne();
    res.json({ message: 'Deleted Goal' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// --- SUBSCRIPTION ROUTES ---

router.get('/subscriptions', protect, async (req, res) => {
  try {
    const subscriptions = await Subscription.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(subscriptions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/subscriptions', protect, async (req, res) => {
  try {
    const subscription = new Subscription({
      user: req.user._id,
      name: req.body.name,
      amount: req.body.amount,
      day: req.body.day,
    });
    const newSubscription = await subscription.save();
    res.status(201).json(newSubscription);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/subscriptions/:id', protect, async (req, res) => {
  try {
    const subscription = await Subscription.findOne({ _id: req.params.id, user: req.user._id });
    if (!subscription) return res.status(404).json({ message: 'Subscription not found' });

    await subscription.deleteOne();
    res.json({ message: 'Deleted Subscription' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
