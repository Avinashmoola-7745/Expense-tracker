import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

function Dashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    const now = new Date();
    axios.get('/api/summary/monthly', {
      params: { year: now.getFullYear(), month: now.getMonth() + 1 }
    }).then(res => setSummary(res.data)).catch(console.error);

    axios.get('/api/transactions', { params: { limit: 5 } })
      .then(res => setRecent(res.data.transactions))
      .catch(console.error);
  }, []);

  return (
    <div className="container dashboard">
      <h2>Welcome, {user?.username}</h2>
      <p className="dash-sub">This month's overview</p>

      {summary && (
        <div className="summary-cards">
          <div className="card income-card">
            <p className="card-label">Income</p>
            <p className="card-value">₹{summary.income.toFixed(2)}</p>
          </div>
          <div className="card expense-card">
            <p className="card-label">Expenses</p>
            <p className="card-value">₹{summary.expense.toFixed(2)}</p>
          </div>
          <div className={`card balance-card ${summary.balance >= 0 ? 'positive' : 'negative'}`}>
            <p className="card-label">Balance</p>
            <p className="card-value">₹{summary.balance.toFixed(2)}</p>
          </div>
        </div>
      )}

      <div className="dash-recent">
        <div className="dash-recent-header">
          <h3>Recent Transactions</h3>
          <Link to="/transactions">View All</Link>
        </div>
        {recent.length === 0 ? (
          <p className="no-data">No transactions yet. <Link to="/add">Add one</Link></p>
        ) : (
          <table className="tx-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Description</th>
                <th>Type</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {recent.map(tx => (
                <tr key={tx._id}>
                  <td>{new Date(tx.date).toLocaleDateString()}</td>
                  <td>{tx.category}</td>
                  <td>{tx.description || '-'}</td>
                  <td>
                    <span className={`badge ${tx.type}`}>{tx.type}</span>
                  </td>
                  <td className={tx.type === 'income' ? 'amount-income' : 'amount-expense'}>
                    {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
