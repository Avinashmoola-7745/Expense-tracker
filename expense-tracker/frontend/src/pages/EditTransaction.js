import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import './TransactionForm.css';

function EditTransaction() {
  const { id } = useParams();
  const [form, setForm] = useState({
    type: 'expense',
    amount: '',
    category: '',
    description: '',
    date: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`/api/transactions/${id}`).then(res => {
      const tx = res.data;
      setForm({
        type: tx.type,
        amount: tx.amount,
        category: tx.category,
        description: tx.description || '',
        date: new Date(tx.date).toISOString().split('T')[0]
      });
    }).catch(() => setError('Could not load transaction'));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await axios.put(`/api/transactions/${id}`, form);
      navigate('/transactions');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update');
    }
  };

  return (
    <div className="container tx-form-page">
      <h2>Edit Transaction</h2>
      {error && <p className="error-msg">{error}</p>}
      <form onSubmit={handleSubmit} className="tx-form">
        <div className="form-group">
          <label>Type</label>
          <select name="type" value={form.type} onChange={handleChange}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        <div className="form-group">
          <label>Amount (₹) *</label>
          <input type="number" name="amount" value={form.amount} onChange={handleChange} min="0" step="0.01" required />
        </div>
        <div className="form-group">
          <label>Category *</label>
          <input type="text" name="category" value={form.category} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Description</label>
          <input type="text" name="description" value={form.description} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Date</label>
          <input type="date" name="date" value={form.date} onChange={handleChange} />
        </div>
        <button type="submit" className="btn-submit">Update Transaction</button>
      </form>
    </div>
  );
}

export default EditTransaction;
