import React, { useState, useEffect } from 'react';
import { transactionAPI } from '../services/api';
import TransactionList from './TransactionList';
import TransactionForm from './TransactionForm';
import Summary from './Summary';
import './Dashboard.css';

function Dashboard({ user }) {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');

    try {
      const [transactionsRes, summaryRes] = await Promise.all([
        transactionAPI.getAll(),
        transactionAPI.getSummary(),
      ]);

      setTransactions(transactionsRes.data.transactions);
      setSummary(summaryRes.data.summary);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to load data'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleTransactionCreated = () => {
    setShowForm(false);
    fetchData(); // Refresh data
  };

  const handleTransactionDeleted = async (id) => {
    try {
      await transactionAPI.delete(id);
      fetchData(); // Refresh data
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to delete transaction'
      );
    }
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading-message">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      <Summary summary={summary} />

      <div className="dashboard-actions">
        <button
          className="btn btn-success"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '❌ Cancel' : '➕ New Transaction'}
        </button>
      </div>

      {showForm && (
        <TransactionForm
          onSuccess={handleTransactionCreated}
          onCancel={() => setShowForm(false)}
        />
      )}

      <TransactionList
        transactions={transactions}
        onDelete={handleTransactionDeleted}
      />
    </div>
  );
}

export default Dashboard;
