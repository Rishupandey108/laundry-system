import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { dashboardAPI } from '../utils/api';

const STATUS_COLORS = { RECEIVED: '#4f9cf9', PROCESSING: '#d29922', READY: '#bc8cff', DELIVERED: '#3fb950' };

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardAPI.getStats().then(r => { setStats(r.data.stats); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ color: 'var(--muted)', padding: 40 }}>Loading dashboard...</div>;
  if (!stats) return <div style={{ color: 'var(--danger)', padding: 40 }}>Failed to load stats</div>;

  const pieData = Object.entries(stats.ordersPerStatus).map(([name, value]) => ({ name, value }));

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Dashboard</div>
          <div className="page-subtitle">Your store at a glance</div>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat-card blue"><div className="stat-icon">📦</div><div className="stat-value">{stats.totalOrders}</div><div className="stat-label">Total Orders</div></div>
        <div className="stat-card green"><div className="stat-icon">💰</div><div className="stat-value">₹{stats.totalRevenue.toLocaleString()}</div><div className="stat-label">Total Revenue</div></div>
        <div className="stat-card yellow"><div className="stat-icon">⏳</div><div className="stat-value">{stats.ordersPerStatus.PROCESSING + stats.ordersPerStatus.RECEIVED}</div><div className="stat-label">Active Orders</div></div>
        <div className="stat-card purple"><div className="stat-icon">✅</div><div className="stat-value">{stats.ordersPerStatus.DELIVERED}</div><div className="stat-label">Delivered</div></div>
      </div>
      <div className="charts-grid">
        <div className="card">
          <div className="card-title">Revenue (Last 7 Days)</div>
          {stats.dailyRevenue.length === 0 ? <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>No data yet — create some orders!</div> : (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={stats.dailyRevenue}>
                <XAxis dataKey="_id" tick={{ fontSize: 11, fill: '#8b949e' }} />
                <YAxis tick={{ fontSize: 11, fill: '#8b949e' }} />
                <Tooltip contentStyle={{ background: '#1c2333', border: '1px solid #30363d', borderRadius: 8, color: '#e6edf3' }} />
                <Bar dataKey="revenue" fill="#4f9cf9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
        <div className="card">
          <div className="card-title">Orders by Status</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({ name, value }) => value > 0 ? `${name}: ${value}` : ''} labelLine={false} fontSize={10}>
                {pieData.map((entry) => <Cell key={entry.name} fill={STATUS_COLORS[entry.name]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#1c2333', border: '1px solid #30363d', borderRadius: 8, color: '#e6edf3' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card">
        <div className="card-title">Recent Orders</div>
        {stats.recentOrders.length === 0 ? (
          <div className="empty"><div className="empty-icon">📭</div><div className="empty-title">No orders yet</div></div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead><tr><th>Order ID</th><th>Customer</th><th>Phone</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>
                {stats.recentOrders.map(o => (
                  <tr key={o._id}>
                    <td><span className="order-id">{o.orderId}</span></td>
                    <td>{o.customerName}</td>
                    <td style={{ color: 'var(--muted)' }}>{o.phoneNumber}</td>
                    <td style={{ color: 'var(--success)', fontWeight: 600 }}>₹{o.totalAmount}</td>
                    <td><span className={`badge badge-${o.status}`}>{o.status}</span></td>
                    <td style={{ color: 'var(--muted)' }}>{new Date(o.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
