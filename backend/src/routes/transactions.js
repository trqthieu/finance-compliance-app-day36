const express = require('express');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

// Mock transaction database
let transactions = [
  {
    id: '1',
    userId: '1',
    type: 'deposit',
    amount: 1000.00,
    currency: 'USD',
    description: 'Initial deposit',
    timestamp: new Date('2024-01-01T10:00:00Z').toISOString(),
    status: 'completed'
  },
  {
    id: '2',
    userId: '1',
    type: 'withdrawal',
    amount: 250.00,
    currency: 'USD',
    description: 'ATM withdrawal',
    timestamp: new Date('2024-01-02T14:30:00Z').toISOString(),
    status: 'completed'
  },
  {
    id: '3',
    userId: '2',
    type: 'deposit',
    amount: 500.00,
    currency: 'USD',
    description: 'Salary deposit',
    timestamp: new Date('2024-01-03T09:00:00Z').toISOString(),
    status: 'completed'
  }
];

/**
 * GET /api/transactions
 * Get all transactions for authenticated user
 */
router.get('/', (req, res) => {
  try {
    const userId = req.user.userId;

    // Filter transactions for current user
    const userTransactions = transactions.filter(t => t.userId === userId);

    // Sort by timestamp (newest first)
    userTransactions.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    res.json({
      success: true,
      count: userTransactions.length,
      transactions: userTransactions
    });

  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to fetch transactions'
    });
  }
});

/**
 * GET /api/transactions/:id
 * Get specific transaction by ID
 */
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const transaction = transactions.find(t => t.id === id && t.userId === userId);

    if (!transaction) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Transaction not found'
      });
    }

    res.json({
      success: true,
      transaction
    });

  } catch (error) {
    console.error('Get transaction error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to fetch transaction'
    });
  }
});

/**
 * POST /api/transactions
 * Create new transaction
 */
router.post('/', (req, res) => {
  try {
    const { type, amount, currency, description } = req.body;
    const userId = req.user.userId;

    // Validation
    if (!type || !amount || !currency) {
      return res.status(400).json({
        error: 'Missing fields',
        message: 'Type, amount, and currency are required'
      });
    }

    if (!['deposit', 'withdrawal', 'transfer'].includes(type)) {
      return res.status(400).json({
        error: 'Invalid type',
        message: 'Type must be deposit, withdrawal, or transfer'
      });
    }

    if (amount <= 0) {
      return res.status(400).json({
        error: 'Invalid amount',
        message: 'Amount must be greater than 0'
      });
    }

    // Create new transaction
    const newTransaction = {
      id: uuidv4(),
      userId,
      type,
      amount: parseFloat(amount),
      currency,
      description: description || `${type} transaction`,
      timestamp: new Date().toISOString(),
      status: 'completed'
    };

    transactions.push(newTransaction);

    // Log audit trail
    console.log('Transaction created:', {
      transactionId: newTransaction.id,
      userId,
      type,
      amount,
      timestamp: newTransaction.timestamp
    });

    res.status(201).json({
      success: true,
      message: 'Transaction created successfully',
      transaction: newTransaction
    });

  } catch (error) {
    console.error('Create transaction error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to create transaction'
    });
  }
});

/**
 * DELETE /api/transactions/:id
 * Delete transaction (admin only - demo purposes)
 */
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const index = transactions.findIndex(t => t.id === id && t.userId === userId);

    if (index === -1) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Transaction not found'
      });
    }

    const deleted = transactions.splice(index, 1)[0];

    // Log audit trail
    console.log('Transaction deleted:', {
      transactionId: deleted.id,
      userId,
      timestamp: new Date().toISOString()
    });

    res.json({
      success: true,
      message: 'Transaction deleted successfully',
      transaction: deleted
    });

  } catch (error) {
    console.error('Delete transaction error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to delete transaction'
    });
  }
});

/**
 * GET /api/transactions/stats/summary
 * Get transaction summary for user
 */
router.get('/stats/summary', (req, res) => {
  try {
    const userId = req.user.userId;

    const userTransactions = transactions.filter(t => t.userId === userId);

    const summary = {
      totalTransactions: userTransactions.length,
      totalDeposits: userTransactions
        .filter(t => t.type === 'deposit')
        .reduce((sum, t) => sum + t.amount, 0),
      totalWithdrawals: userTransactions
        .filter(t => t.type === 'withdrawal')
        .reduce((sum, t) => sum + t.amount, 0),
      balance: 0
    };

    summary.balance = summary.totalDeposits - summary.totalWithdrawals;

    res.json({
      success: true,
      summary
    });

  } catch (error) {
    console.error('Get summary error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to fetch summary'
    });
  }
});

module.exports = router;
