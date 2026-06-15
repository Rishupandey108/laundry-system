import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { ordersAPI, garmentsAPI } from '../utils/api';

export default function CreateOrder() {
  const [garmentList, setGarmentList] = useState([]);
  const [selected, setSelected] = useState({});
  const [form, setForm] = useState({ customerName: '', phoneNumber: '', notes: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => { garmentsAPI.getAll().then(r => setGarmentList(r.data.garments)); }, []);

  const toggle = (g) => {
    setSelected(prev => {
      if (prev[g._id]) { const n = { ...prev }; delete n[g._id]; return n; }
      return { ...prev, [g._id]: { ...g, quantity: 1 } };
    });
  };

  const setQty = (id, qty) => { if (qty < 1) return; setSelected(prev => ({ ...prev, [id]: { ...prev[id], quantity: qty } })); };

  const selectedList = Object.values(selected);
  const total = selectedList.reduce((s, g) => s + g.price * g.quantity, 0);

  const submit = async () => {
    if (!form.customerName || !form.phoneNumber) return toast.error('Fill customer details');
    if (selectedList.length === 0) return toast.error('Select at least one garment');
    setLoading(true);
    try {
      const garments = selectedList.map(g => ({ garmentId: g._id, name: g.name, quantity: g.quantity, pricePerItem: g.price }));
      const res = await ordersAPI.create({ ...form, garments });
      toast.success(`Order ${res.data.order.orderId} created!`);
      navigate('/orders');
    } catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <div className="page-header">
        <div><div className="page-title">New Order</div><div className="page-subtitle">Create a new laundry order</div></div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 20 }}>
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-title">Customer Details</div>
            <div className="form-grid">
              <div className="form-group"><label>Customer Name *</label><input placeholder="e.g. Ravi Kumar" value={form.customerName} onChange={e => setForm({ ...form, customerName: e.target.value })} /></div>
              <div className="form-group"><label>Phone Number *</label><input placeholder="e.g. 9876543210" value={form.phoneNumber} onChange={e => setForm({ ...form, phoneNumber: e.target.value })} /></div>
              <div className="form-group full"><label>Notes (optional)</label><input placeholder="Special instructions..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
            </div>
          </div>
          <div className="card">
            <div className="card-title">Select Garments</div>
            <div className="garment-grid">
              {garmentList.map(g => (
                <div key={g._id} className={`g-card${selected[g._id] ? ' selected' : ''}`} onClick={() => toggle(g)}>
                  <span className="g-icon">{g.icon}</span>
                  <div className="g-name">{g.name}</div>
                  <div className="g-price">₹{g.price}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <div className="card" style={{ position: 'sticky', top: 20 }}>
            <div className="card-title">Order Summary</div>
            {selectedList.length === 0 ? (
              <div style={{ color: 'var(--muted)', fontSize: '0.85rem', padding: '20px 0', textAlign: 'center' }}>👆 Select garments to add</div>
            ) : (
              <>
                <div style={{ marginBottom: 12 }}>
                  {selectedList.map(g => (
                    <div key={g._id} className="order-row">
                      <div style={{ flex: 1 }}><div style={{ fontWeight: 500 }}>{g.icon} {g.name}</div><div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>₹{g.price} each</div></div>
                      <div className="qty-ctrl">
                        <button className="qty-btn" onClick={() => setQty(g._id, g.quantity - 1)}>−</button>
                        <span className="qty-num">{g.quantity}</span>
                        <button className="qty-btn" onClick={() => setQty(g._id, g.quantity + 1)}>+</button>
                        <button className="qty-btn" style={{ color: 'var(--danger)' }} onClick={() => toggle(g)}>×</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bill-box">
                  {selectedList.map(g => (<div className="bill-row" key={g._id}><span>{g.name} × {g.quantity}</span><span>₹{g.price * g.quantity}</span></div>))}
                  <div className="bill-total"><span className="bill-total-label">Total Bill</span><span className="bill-total-amt">₹{total}</span></div>
                </div>
              </>
            )}
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 16 }} onClick={submit} disabled={loading}>{loading ? 'Creating...' : '✅ Create Order'}</button>
            <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }} onClick={() => navigate('/orders')}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}
