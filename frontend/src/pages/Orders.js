import React, { useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { ordersAPI } from '../utils/api';

const STATUSES = ['', 'RECEIVED', 'PROCESSING', 'READY', 'DELIVERED'];
const STATUS_NEXT = { RECEIVED: 'PROCESSING', PROCESSING: 'READY', READY: 'DELIVERED' };

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  const load = useCallback(() => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (status) params.status = status;
    ordersAPI.getAll(params).then(r => { setOrders(r.data.orders); setTotal(r.data.total); }).finally(() => setLoading(false));
  }, [search, status]);

  useEffect(() => { const t = setTimeout(load, 300); return () => clearTimeout(t); }, [load]);

  const advanceStatus = async (order) => {
    const next = STATUS_NEXT[order.status];
    if (!next) return toast('Already delivered');
    try { await ordersAPI.updateStatus(order._id, next); toast.success(`Status → ${next}`); load(); }
    catch { toast.error('Update failed'); }
  };

  const deleteOrder = async (id) => {
    if (!window.confirm('Delete this order?')) return;
    try { await ordersAPI.delete(id); toast.success('Deleted'); load(); }
    catch { toast.error('Delete failed'); }
  };

  return (
    <div>
      <div className="page-header">
        <div><div className="page-title">Orders</div><div className="page-subtitle">{total} total orders</div></div>
        <button className="btn btn-primary" onClick={() => navigate('/orders/new')}>➕ New Order</button>
      </div>
      <div className="filter-bar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input placeholder="Search by name, phone, order ID..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select value={status} onChange={e => setStatus(e.target.value)} style={{ minWidth: 150 }}>
          {STATUSES.map(s => <option key={s} value={s}>{s || 'All Statuses'}</option>)}
        </select>
      </div>
      <div className="card">
        {loading ? <div style={{ color: 'var(--muted)', padding: 20 }}>Loading...</div> : orders.length === 0 ? (
          <div className="empty"><div className="empty-icon">📭</div><div className="empty-title">No orders found</div></div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead><tr><th>Order ID</th><th>Customer</th><th>Phone</th><th>Garments</th><th>Total</th><th>Status</th><th>Est. Delivery</th><th>Actions</th></tr></thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o._id}>
                    <td><span className="order-id" onClick={() => setSelected(o)}>{o.orderId}</span></td>
                    <td style={{ fontWeight: 500 }}>{o.customerName}</td>
                    <td style={{ color: 'var(--muted)' }}>{o.phoneNumber}</td>
                    <td style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{o.garments.map(g => `${g.name}×${g.quantity}`).join(', ')}</td>
                    <td style={{ fontWeight: 600, color: 'var(--success)' }}>₹{o.totalAmount}</td>
                    <td><span className={`badge badge-${o.status}`}>{o.status}</span></td>
                    <td style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{o.estimatedDelivery ? new Date(o.estimatedDelivery).toLocaleDateString() : '—'}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        {STATUS_NEXT[o.status] && <button className="btn btn-sm btn-secondary" onClick={() => advanceStatus(o)}>→ {STATUS_NEXT[o.status]}</button>}
                        <button className="btn btn-sm btn-danger" onClick={() => deleteOrder(o._id)}>🗑</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Order {selected.orderId}</div>
              <button className="modal-close" onClick={() => setSelected(null)}>×</button>
            </div>
            <div style={{ marginBottom: 16 }}>
              <div className="detail-row"><span className="detail-label">Customer</span><span>{selected.customerName}</span></div>
              <div className="detail-row"><span className="detail-label">Phone</span><span>{selected.phoneNumber}</span></div>
              <div className="detail-row"><span className="detail-label">Status</span><span className={`badge badge-${selected.status}`}>{selected.status}</span></div>
              <div className="detail-row"><span className="detail-label">Est. Delivery</span><span>{selected.estimatedDelivery ? new Date(selected.estimatedDelivery).toLocaleDateString() : '—'}</span></div>
              <div className="detail-row"><span className="detail-label">Created</span><span>{new Date(selected.createdAt).toLocaleString()}</span></div>
            </div>
            <div className="card-title">Garments</div>
            {selected.garments.map((g, i) => (
              <div key={i} className="order-row">
                <div style={{ flex: 1 }}><div style={{ fontWeight: 500 }}>{g.name} × {g.quantity}</div><div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>₹{g.pricePerItem} each</div></div>
                <div style={{ fontWeight: 600, color: 'var(--success)' }}>₹{g.subtotal}</div>
              </div>
            ))}
            <div className="bill-box" style={{ marginTop: 12 }}>
              <div className="bill-total"><span className="bill-total-label">Total Amount</span><span className="bill-total-amt">₹{selected.totalAmount}</span></div>
            </div>
            {selected.notes && <div style={{ marginTop: 12, color: 'var(--muted)', fontSize: '0.85rem' }}>📝 {selected.notes}</div>}
          </div>
        </div>
      )}
    </div>
  );
}
