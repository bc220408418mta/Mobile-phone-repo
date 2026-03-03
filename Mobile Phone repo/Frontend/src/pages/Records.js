import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const TITLES = {
  all:     'Retrieve All Mobile Phone Records',
  range:   'Records — Price Greater than 10,000 and Less than 20,000',
  premium: 'Records — Price Greater than 20,000',
};

export default function Records({ filter }) {
  const [mobiles, setMobiles] = useState([]);
  const [dbOk, setDbOk]       = useState(false);
  const [msg, setMsg]         = useState(null);
  const nav = useNavigate();

  async function load() {
    try {
      const url =
        filter === 'range'   ? '/api/mobiles/range'   :
        filter === 'premium' ? '/api/mobiles/premium' :
                               '/api/mobiles';
      const res = await axios.get(url);
      setMobiles(res.data);
      setDbOk(true);
    } catch {
      setDbOk(false);
      setMobiles([]);
    }
  }

  useEffect(() => { load(); }, [filter]);

  async function handleDelete(id) {
    if (!window.confirm('Delete this record?')) return;
    try {
      await axios.delete(`/api/mobiles/${id}`);
      setMsg({ type: 'success', text: 'Record deleted.' });
      load();
    } catch {
      setMsg({ type: 'error', text: 'Failed to delete.' });
    }
  }

  return (
    <div className="page">
      <h2>{TITLES[filter]}</h2>

      {/* DB Connection Status */}
      <div className={`db-badge ${dbOk ? 'connected' : 'disconnected'}`}>
        {dbOk ? '✅ Database Connected' : '❌ Database Not Connected'}
      </div>

      {/* Quick filter tabs */}
      <div className="tabs">
        <button className={`btn ${filter === 'all'     ? 'active' : ''}`} onClick={() => nav('/all')}>All Records</button>
        <button className={`btn ${filter === 'range'   ? 'active' : ''}`} onClick={() => nav('/range')}>Price 10,000 – 20,000</button>
        <button className={`btn ${filter === 'premium' ? 'active' : ''}`} onClick={() => nav('/premium')}>Price &gt; 20,000</button>
      </div>

      {msg && <div className={`msg ${msg.type}`}>{msg.text}</div>}

      {mobiles.length === 0 ? (
        <div className="empty">No records found.</div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Brand</th>
              <th>Model</th>
              <th>Price (Rs.)</th>
              <th>RAM</th>
              <th>Storage</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {mobiles.map((m, i) => (
              <tr key={m._id}>
                <td>{i + 1}</td>
                <td>{m.name}</td>
                <td>{m.brand}</td>
                <td>{m.model}</td>
                <td>{m.price.toLocaleString()}</td>
                <td>{m.ram}</td>
                <td>{m.storage}</td>
                <td>
                  <button className="btn btn-red" onClick={() => handleDelete(m._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p style={{ marginTop: 12, color: '#888', fontSize: 13 }}>
        Total records shown: <strong>{mobiles.length}</strong>
      </p>
    </div>
  );
}
