const Transaction = require('../models/Transaction');

const getMonthlySummary = async (req, res) => {
  try {
    const { year, month } = req.query;
    const y = parseInt(year) || new Date().getFullYear();
    const m = parseInt(month) || new Date().getMonth() + 1;

    const start = new Date(y, m - 1, 1);
    const end = new Date(y, m, 1);

    const data = await Transaction.aggregate([
      {
        $match: {
          user: req.user._id,
          date: { $gte: start, $lt: end }
        }
      },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' }
        }
      }
    ]);

    const byCategory = await Transaction.aggregate([
      {
        $match: {
          user: req.user._id,
          date: { $gte: start, $lt: end }
        }
      },
      {
        $group: {
          _id: { type: '$type', category: '$category' },
          total: { $sum: '$amount' }
        }
      },
      { $sort: { total: -1 } }
    ]);

    const income = data.find(d => d._id === 'income')?.total || 0;
    const expense = data.find(d => d._id === 'expense')?.total || 0;

    res.json({
      year: y,
      month: m,
      income,
      expense,
      balance: income - expense,
      byCategory
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getYearlySummary = async (req, res) => {
  try {
    const year = parseInt(req.query.year) || new Date().getFullYear();
    const start = new Date(year, 0, 1);
    const end = new Date(year + 1, 0, 1);

    const data = await Transaction.aggregate([
      {
        $match: {
          user: req.user._id,
          date: { $gte: start, $lt: end }
        }
      },
      {
        $group: {
          _id: {
            month: { $month: '$date' },
            type: '$type'
          },
          total: { $sum: '$amount' }
        }
      },
      { $sort: { '_id.month': 1 } }
    ]);

    const months = Array.from({ length: 12 }, (_, i) => {
      const income = data.find(d => d._id.month === i + 1 && d._id.type === 'income')?.total || 0;
      const expense = data.find(d => d._id.month === i + 1 && d._id.type === 'expense')?.total || 0;
      return { month: i + 1, income, expense, balance: income - expense };
    });

    const totalIncome = months.reduce((s, m) => s + m.income, 0);
    const totalExpense = months.reduce((s, m) => s + m.expense, 0);

    res.json({
      year,
      months,
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getMonthlySummary, getYearlySummary };
