import React, { useState, useEffect } from 'react';
import axios from 'axios';

const blank = { name: '', brand: '', model: '', price: '', ram: '', storage: '' };

export default function Insert() {
  const [form, setForm]   = useState(blank);
  const [msg, setMsg]     = useState(null);
  const [dbOk, setDbOk]   = useState(false);

  // Check DB connection by hitting the server
  useEffect(() => {
    axios.get('/api/mobiles')
      .then(() => setDbOk(true))
      .catch(() => setDbOk(false));
  }, []);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg(null);
    const { name, brand, model, price, ram, storage } = form;
    if (!name || !brand || !model || !price || !ram || !storage) {
      setMsg({ type: 'error', text: 'Please fill in all fields.' });
      return;
    }
    try {
      await axios.post('/api/mobiles', { ...form, price: Number(price) });
      setMsg({ type: 'success', text: 'Mobile record inserted into database successfully!' });
      setForm(blank);
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.message || 'Failed to insert record.' });
    }
  }

  return (
    <div className="page">
      <h2>Insert Mobile Phone Record</h2>

      {/* DB Connection Status */}
      <div className={`db-badge ${dbOk ? 'connected' : 'disconnected'}`}>
        {dbOk ? '✅ Database Connected' : '❌ Database Not Connected'}
      </div>

      {msg && <div className={`msg ${msg.type}`}>{msg.text}</div>}

      <div className="card">
        <form onSubmit={handleSubmit}>

          <div className="form-row">
            <div className="form-group">
              <label>Phone Name</label>
              <input name="name" value={form.name} onChange={change} placeholder="e.g. Samsung Galaxy A54" />
            </div>
            <div className="form-group">
              <label>Brand</label>
              <input name="brand" value={form.brand} onChange={change} placeholder="e.g. Samsung" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Model</label>
              <input name="model" value={form.model} onChange={change} placeholder="e.g. SM-A546" />
            </div>
            <div className="form-group">
              <label>Price (Rs.)</label>
              <input name="price" type="number" value={form.price} onChange={change} placeholder="e.g. 15000" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>RAM</label>
              <select name="ram" value={form.ram} onChange={change}>
                <option value="">Select RAM</option>
                {['2GB','3GB','4GB','6GB','8GB','12GB'].map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Storage</label>
              <select name="storage" value={form.storage} onChange={change}>
                <option value="">Select Storage</option>
                {['32GB','64GB','128GB','256GB','512GB'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-green">Insert Record into Database</button>
        </form>
      </div>
    </div>
  );
}
