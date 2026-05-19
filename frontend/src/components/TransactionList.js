import React from 'react';
import './TransactionList.css';

function TransactionList({ transactions, onDelete }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'deposit':
        return '📥';
      case 'withdrawal':
        return '📤';
      case 'transfer':
        return '🔄';
      default:
        return '💵';
    }
  };

  const getTypeClass = (type) => {
    switch (type) {
      case 'deposit':
        return 'deposit';
      case 'withdrawal':
        return 'withdrawal';
      case 'transfer':
        return 'transfer';
      default:
        return '';
    }
  };

  if (transactions.length === 0) {
    return (
      <div className="card">
        <div className="no-transactions">
          <p>📭 No transactions yet</p>
          <p className="subtitle">Create your first transaction to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="transaction-list">
      <h2>📜 Transaction History</h2>

      <div className="transactions">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="transaction-card card">
            <div className="transaction-header">
              <div className="transaction-icon">
                {getTypeIcon(transaction.type)}
              </div>
              <div className="transaction-info">
                <h3>{transaction.description}</h3>
                <p className="transaction-date">
                  {formatDate(transaction.timestamp)}
                </p>
              </div>
            </div>

            <div className="transaction-details">
              <div className={`transaction-amount ${getTypeClass(transaction.type)}`}>
                {transaction.type === 'withdrawal' ? '-' : '+'}
                {formatCurrency(transaction.amount)}
              </div>

              <div className="transaction-meta">
                <span className={`transaction-type ${getTypeClass(transaction.type)}`}>
                  {transaction.type}
                </span>
                <span className="transaction-currency">
                  {transaction.currency}
                </span>
              </div>
            </div>

            <button
              className="btn-delete"
              onClick={() => onDelete(transaction.id)}
              title="Delete transaction"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TransactionList;
