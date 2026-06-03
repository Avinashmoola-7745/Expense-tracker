import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Summary.css';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function Summary() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [monthly, setMonthly] = useState(null);
  const [yearly, setYearly] = useState(null);
  const [tab, setTab] = useState('monthly');

  useEffect(() => {
    if (tab === 'monthly') {
      axios.get('/api/summary/monthly', { params: { year, month } })
        .then(res => setMonthly(res.data))
        .catch(console.error);
    } else {
      axios.get('/api/summary/yearly', { params: { year } })
        .then(res => setYearly(res.data))
        .catch(console.error);
    }
  }, [tab, year, month]);

  const yearlyChartData = yearly?.months.map(m => ({
    name: MONTH_NAMES[m.month - 1],
    Income: m.income,
    Expense: m.expense
  }));

  return (
    <div className="container summary-page">
      <h2>Summary</h2>

      <div className="summary-tabs">
        <button className={tab === 'monthly' ? 'active' : ''} onClick={() => setTab('monthly')}>Monthly</button>
        <button className={tab === 'yearly' ? 'active' : ''} onClick={() => setTab('yearly')}>Yearly</button>
      </div>

      <div className="summary-controls">
        <select value={year} onChange={e => setYear(parseInt(e.target.value))}>
          {[2023, 2024, 2025, 2026].map(y => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
        {tab === 'monthly' && (
          <select value={month} onChange={e => setMonth(parseInt(e.target.value))}>
            {MONTH_NAMES.map((name, i) => (
              <option key={i} value={i + 1}>{name}</option>
            ))}
          </select>
        )}
      </div>

      {tab === 'monthly' && monthly && (
        <div className="summary-content">
          <div className="summary-cards">
            <div className="card income-card">
              <p className="card-label">Income</p>
              <p className="card-value">₹{monthly.income.toFixed(2)}</p>
            </div>
            <div className="card expense-card">
              <p className="card-label">Expenses</p>
              <p className="card-value">₹{monthly.expense.toFixed(2)}</p>
            </div>
            <div className={`card balance-card ${monthly.balance >= 0 ? 'positive' : 'negative'}`}>
              <p className="card-label">Balance</p>
              <p className="card-value">₹{monthly.balance.toFixed(2)}</p>
            </div>
          </div>

          {monthly.byCategory.length > 0 && (
            <div className="category-breakdown">
              <h3>Category Breakdown</h3>
              <table className="breakdown-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Category</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {monthly.byCategory.map((item, i) => (
                    <tr key={i}>
                      <td><span className={`badge ${item._id.type}`}>{item._id.type}</span></td>
                      <td>{item._id.category}</td>
                      <td>₹{item.total.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'yearly' && yearly && (
        <div className="summary-content">
          <div className="summary-cards">
            <div className="card income-card">
              <p className="card-label">Total Income</p>
              <p className="card-value">₹{yearly.totalIncome.toFixed(2)}</p>
            </div>
            <div className="card expense-card">
              <p className="card-label">Total Expenses</p>
              <p className="card-value">₹{yearly.totalExpense.toFixed(2)}</p>
            </div>
            <div className={`card balance-card ${yearly.balance >= 0 ? 'positive' : 'negative'}`}>
              <p className="card-label">Net Balance</p>
              <p className="card-value">₹{yearly.balance.toFixed(2)}</p>
            </div>
          </div>

          <div className="chart-wrapper">
            <h3>Monthly Breakdown — {year}</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={yearlyChartData}>
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="Income" fill="#2ecc71" />
                <Bar dataKey="Expense" fill="#e74c3c" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}

export default Summary;
