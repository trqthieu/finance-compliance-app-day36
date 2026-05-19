import React from 'react';
import './Summary.css';

function Summary({ summary }) {
  if (!summary) return null;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="summary-container">
      <div className="summary-card">
        <div className="summary-icon">💰</div>
        <div className="summary-content">
          <h3>Balance</h3>
          <p className={`balance ${summary.balance >= 0 ? 'positive' : 'negative'}`}>
            {formatCurrency(summary.balance)}
          </p>
        </div>
      </div>

      <div className="summary-card">
        <div className="summary-icon">📥</div>
        <div className="summary-content">
          <h3>Total Deposits</h3>
          <p className="amount positive">
            {formatCurrency(summary.totalDeposits)}
          </p>
        </div>
      </div>

      <div className="summary-card">
        <div className="summary-icon">📤</div>
        <div className="summary-content">
          <h3>Total Withdrawals</h3>
          <p className="amount negative">
            {formatCurrency(summary.totalWithdrawals)}
          </p>
        </div>
      </div>

      <div className="summary-card">
        <div className="summary-icon">📊</div>
        <div className="summary-content">
          <h3>Transactions</h3>
          <p className="count">{summary.totalTransactions}</p>
        </div>
      </div>
    </div>
  );
}

export default Summary;
