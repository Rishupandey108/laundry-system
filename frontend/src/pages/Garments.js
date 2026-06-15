import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { garmentsAPI } from '../utils/api';

const ICONS = ['👔','👖','🥻','🧥','🤵','👘','👗','🛏️','🧣','🪟','🧤','🧦','👒','🎩'];

export default function Garments() {
  const [list, setList] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', price: '', icon: '👔' });

  const load = () => garmentsAPI.getAll().then(r => setList(r.data.garments));
  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditing(null); setForm({ name: '', price: '', icon: '👔' }); setShowModal(true); };
  const openEdit = (g) => { setEditing(g); setForm({ name: g.name, price: g.price, icon: g.icon }); setShowModal(true); };

  const save = async () => {
    if (!form.price) return toast.error('Fill all fields');
    try {
      if (editing) await garmentsAPI.update(editing._id, { price: Number(form.price), icon: form.icon });
      else { if (!form.name) return toast.error('Enter garment name'); await garmentsAPI.create({ name: form.name, price: Number(form.price), icon: form.icon }); }
      toast.success(editing ? 'Updated!' : 'Added!');
      setShowModal(false); load();
    } catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
  };

  const remove = async (id) => {
    if (!window.confirm('Remove this garment?')) return;
    try { await garmentsAPI.delete(id); toast.success('Removed'); load(); }
    catch { toast.error('Failed'); }
  };

  return (
    <div>
      <div className="page-header">
        <div><div className="page-title">Garments & Pricing</div><div className="page-subtitle">Configure items and prices</div></div>
        <button className="btn btn-primary" onClick={openAdd}>➕ Add Garment</button>
      </div>
      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Icon</th><th>Garment</th><th>Price per Item</th><th>Actions</th></tr></thead>
            <tbody>
              {list.map(g => (
                <tr key={g._id}>
                  <td style={{ fontSize: '1.4rem' }}>{g.icon}</td>
                  <td style={{ fontWeight: 500 }}>{g.name}</td>
                  <td style={{ color: 'var(--success)', fontWeight: 600 }}>₹{g.price}</td>
                  <td><div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-sm btn-secondary" onClick={() => openEdit(g)}>✏️ Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => remove(g._id)}>🗑</button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{editing ? 'Edit Garment' : 'Add Garment'}</div>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="form-group" style={{ marginBottom: 14 }}>
              <label>Icon</label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {ICONS.map(ic => (
                  <span key={ic} onClick={() => setForm({ ...form, icon: ic })}
                    style={{ fontSize: '1.5rem', cursor: 'pointer', padding: 4, borderRadius: 6, background: form.icon === ic ? 'var(--accent-glow)' : 'transparent', border: form.icon === ic ? '1px solid var(--accent)' : '1px solid transparent' }}>
                    {ic}
                  </span>
                ))}
              </div>
            </div>
            {!editing && (
              <div className="form-group" style={{ marginBottom: 14 }}>
                <label>Garment Name *</label>
                <input placeholder="e.g. Blazer" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
            )}
            <div className="form-group" style={{ marginBottom: 14 }}>
              <label>Price per Item (₹) *</label>
              <input type="number" placeholder="e.g. 80" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={save}>💾 Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
