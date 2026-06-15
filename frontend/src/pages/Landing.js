import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Landing() {
  const canvasRef = useRef(null);
  const [showLogin, setShowLogin] = useState(false);
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let pts = [];
    const rsz = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    rsz(); window.addEventListener('resize', rsz);
    class P {
      constructor() { this.r(); }
      r() { this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height; this.s = Math.random() * 1.4 + 0.4; this.vx = (Math.random() - .5) * .25; this.vy = (Math.random() - .5) * .25; this.o = Math.random() * .45 + .08; this.c = Math.random() > .5 ? '78,142,247' : '123,92,245'; }
      u() { this.x += this.vx; this.y += this.vy; if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.r(); }
      d() { ctx.beginPath(); ctx.arc(this.x, this.y, this.s, 0, Math.PI * 2); ctx.fillStyle = `rgba(${this.c},${this.o})`; ctx.fill(); }
    }
    for (let i = 0; i < 100; i++) pts.push(new P());
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => { p.u(); p.d(); });
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 90) { ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.strokeStyle = `rgba(78,142,247,${.07 * (1 - d / 90)})`; ctx.lineWidth = .5; ctx.stroke(); }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { window.removeEventListener('resize', rsz); cancelAnimationFrame(raf); };
  }, []);

  const handleLogin = async () => {
    if (!form.username || !form.password) return toast.error('Fill all fields');
    setLoading(true);
    try {
      await login(form.username, form.password);
      toast.success('Welcome!');
      navigate('/dashboard');
    } catch { toast.error('Invalid credentials'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ background: '#07090f', minHeight: '100vh', color: '#f0f4ff', fontFamily: "'DM Sans', sans-serif", overflowX: 'hidden' }}>
      <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }} />

      {/* NAV */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '18px 60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(7,9,15,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(78,142,247,0.08)' }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.4rem', fontWeight: 800, background: 'linear-gradient(135deg,#4e8ef7,#7b5cf5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>🧺 LaundryPro</div>
        <button onClick={() => setShowLogin(true)} style={{ padding: '10px 26px', background: 'linear-gradient(135deg,#4e8ef7,#7b5cf5)', border: 'none', borderRadius: 8, color: '#fff', fontFamily: "'DM Sans',sans-serif", fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer' }}>Open Dashboard →</button>
      </nav>

      {/* HERO */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '120px 40px 80px', textAlign: 'center', zIndex: 1 }}>
        <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle,rgba(78,142,247,0.13),transparent 70%)', filter: 'blur(90px)', top: -80, left: -80, animation: 'float 8s ease-in-out infinite', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(123,92,245,0.1),transparent 70%)', filter: 'blur(90px)', top: 80, right: -60, animation: 'float 8s ease-in-out infinite 3s', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 820, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 18px', background: 'rgba(78,142,247,0.08)', border: '1px solid rgba(78,142,247,0.25)', borderRadius: 20, fontSize: '0.76rem', fontWeight: 600, color: '#4e8ef7', letterSpacing: '.8px', textTransform: 'uppercase', marginBottom: 32 }}>
            <span style={{ width: 6, height: 6, background: '#22d3a5', borderRadius: '50%', animation: 'blink 2s ease-in-out infinite' }} />
            Your Laundry Store — Digitized
          </div>
          <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(2.6rem,5.5vw,4.8rem)', fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, marginBottom: 22 }}>
            <span style={{ display: 'block', color: '#f0f4ff' }}>Run Your Store</span>
            <span style={{ display: 'block', background: 'linear-gradient(135deg,#4e8ef7 0%,#7b5cf5 50%,#22d3a5 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Smarter & Faster</span>
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#7a8fab', maxWidth: 520, margin: '0 auto 40px', lineHeight: 1.75, fontWeight: 300 }}>Create orders, track garments, calculate bills, and manage your entire dry cleaning store from one simple dashboard.</p>
          <button onClick={() => setShowLogin(true)} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '15px 36px', background: 'linear-gradient(135deg,#4e8ef7,#7b5cf5)', border: 'none', borderRadius: 12, color: '#fff', fontFamily: "'DM Sans',sans-serif", fontSize: '1.05rem', fontWeight: 600, cursor: 'pointer', transition: '.3s' }}>
            Open My Dashboard →
          </button>

          {/* Floating Cards */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginTop: 70, flexWrap: 'wrap' }}>
            {[
              { icon: '💰', label: "Today's Revenue", value: '₹3,240', sub: '↑ 8 orders today' },
              { icon: '📦', label: 'Active Orders', value: '12', sub: '5 ready for pickup' },
              { icon: '✅', label: 'Delivered Today', value: '8', sub: '100% on time' }
            ].map((c, i) => (
              <div key={i} style={{ background: '#111827', border: '1px solid #243550', borderRadius: 16, padding: '22px 24px', minWidth: 180, flex: 1, maxWidth: 220, animation: `cfloat 6s ease-in-out infinite ${i * 2}s`, boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: 10 }}>{c.icon}</div>
                <div style={{ fontSize: '.7rem', color: '#7a8fab', textTransform: 'uppercase', letterSpacing: '.6px', marginBottom: 5 }}>{c.label}</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '1.5rem', fontWeight: 800 }}>{c.value}</div>
                <div style={{ fontSize: '.75rem', color: '#22d3a5', marginTop: 5, fontWeight: 500 }}>{c.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ position: 'relative', zIndex: 1, padding: '100px 60px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ fontSize: '.75rem', fontWeight: 600, color: '#4e8ef7', textTransform: 'uppercase', letterSpacing: '1.5px', textAlign: 'center', marginBottom: 14 }}>What you get</div>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(1.7rem,3vw,2.6rem)', fontWeight: 800, textAlign: 'center', letterSpacing: -1, marginBottom: 60 }}>Everything to Run Your Store Daily</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 18 }}>
          {[
            { icon: '📋', color: 'rgba(78,142,247,0.1)', border: 'rgba(78,142,247,0.2)', title: 'Create Orders Instantly', desc: 'Add customer name, phone, select garments and quantities — bill calculates automatically. Each order gets a unique ID.' },
            { icon: '🔄', color: 'rgba(123,92,245,0.1)', border: 'rgba(123,92,245,0.2)', title: 'Track Order Status', desc: 'Move orders from Received → Processing → Ready → Delivered with one click. Full history saved automatically.' },
            { icon: '📊', color: 'rgba(34,211,165,0.1)', border: 'rgba(34,211,165,0.2)', title: 'Dashboard Overview', desc: 'See total orders, revenue, active orders, and delivered counts at a glance with beautiful charts.' },
            { icon: '🔍', color: 'rgba(245,166,35,0.1)', border: 'rgba(245,166,35,0.2)', title: 'Search & Filter Orders', desc: 'Find any order instantly by customer name, phone number, or order ID. Filter by status in one click.' },
            { icon: '👔', color: 'rgba(240,98,146,0.1)', border: 'rgba(240,98,146,0.2)', title: 'Manage Garment Prices', desc: 'Set your own prices for shirts, pants, sarees, jackets and more. Add new garments anytime.' },
            { icon: '📅', color: 'rgba(34,211,165,0.07)', border: 'rgba(34,211,165,0.15)', title: 'Estimated Delivery', desc: 'Every order automatically gets an estimated delivery date so customers know when to collect.' },
          ].map((f, i) => (
            <div key={i} style={{ background: '#111827', border: '1px solid #1e2d47', borderRadius: 16, padding: 28, transition: '.3s', cursor: 'default' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = '#243550'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = '#1e2d47'; }}>
              <div style={{ width: 50, height: 50, borderRadius: 12, background: f.color, border: `1px solid ${f.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: 16 }}>{f.icon}</div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>{f.title}</div>
              <div style={{ color: '#7a8fab', fontSize: '.86rem', lineHeight: 1.65 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ position: 'relative', zIndex: 1, padding: '80px 60px', textAlign: 'center' }}>
        <div style={{ fontSize: '.75rem', fontWeight: 600, color: '#4e8ef7', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: 14 }}>How it works</div>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(1.7rem,3vw,2.6rem)', fontWeight: 800, letterSpacing: -1, marginBottom: 60 }}>4 Steps — Order to Delivery</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 30, maxWidth: 900, margin: '0 auto' }}>
          {[
            { icon: '📝', title: 'Create Order', desc: 'Enter customer details, pick garments, bill calculated instantly', color: '#4e8ef7' },
            { icon: '🧺', title: 'Start Processing', desc: 'Update status when clothes are being cleaned', color: '#7b5cf5' },
            { icon: '✅', title: 'Mark as Ready', desc: 'Set Ready when clothes are packed for pickup', color: '#f5a623' },
            { icon: '🚀', title: 'Mark Delivered', desc: 'Complete the order when customer picks up', color: '#22d3a5' },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', border: `2px solid ${s.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', margin: '0 auto 18px', background: '#07090f' }}>{s.icon}</div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '.95rem', fontWeight: 700, marginBottom: 6 }}>{s.title}</div>
              <div style={{ color: '#7a8fab', fontSize: '.82rem', lineHeight: 1.6 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ position: 'relative', zIndex: 1, padding: '80px 40px', textAlign: 'center' }}>
        <div style={{ maxWidth: 580, margin: '0 auto', background: 'linear-gradient(135deg,rgba(78,142,247,0.07),rgba(123,92,245,0.07))', border: '1px solid rgba(78,142,247,0.2)', borderRadius: 24, padding: '60px 40px' }}>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(1.8rem,3vw,2.4rem)', fontWeight: 800, letterSpacing: -1, marginBottom: 14 }}>Ready to Open Your Dashboard?</h2>
          <p style={{ color: '#7a8fab', fontSize: '.95rem', marginBottom: 36, lineHeight: 1.65 }}>Your entire store is one click away — orders, garments, revenue and more.</p>
          <button onClick={() => setShowLogin(true)} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '15px 36px', background: 'linear-gradient(135deg,#4e8ef7,#7b5cf5)', border: 'none', borderRadius: 12, color: '#fff', fontFamily: "'DM Sans',sans-serif", fontSize: '1rem', fontWeight: 600, cursor: 'pointer' }}>
            Open Dashboard →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ position: 'relative', zIndex: 1, padding: '40px 60px', background: '#0d1220', borderTop: '1px solid #1e2d47', textAlign: 'center' }}>
        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '1.3rem', fontWeight: 800, background: 'linear-gradient(135deg,#4e8ef7,#7b5cf5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 8 }}>🧺 LaundryPro</div>
        <p style={{ color: '#3a4a61', fontSize: '.8rem' }}>Your dry cleaning store, fully managed.</p>
      </footer>

      {/* LOGIN MODAL */}
      {showLogin && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(7,9,15,0.97)', backdropFilter: 'blur(10px)' }} onClick={e => e.target === e.currentTarget && setShowLogin(false)}>
          <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', width: 820, maxWidth: '95vw', background: '#111827', border: '1px solid #243550', borderRadius: 24, overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,0.7)' }}>
            <button onClick={() => setShowLogin(false)} style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(255,255,255,0.06)', border: '1px solid #1e2d47', color: '#7a8fab', cursor: 'pointer', width: 34, height: 34, borderRadius: 8, fontSize: '1.1rem', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>×</button>
            {/* Left */}
            <div style={{ padding: '56px 48px', background: 'linear-gradient(145deg,rgba(78,142,247,0.12),rgba(123,92,245,0.12))', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '2rem', fontWeight: 800, background: 'linear-gradient(135deg,#4e8ef7,#7b5cf5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 10 }}>🧺 LaundryPro</div>
              <div style={{ color: '#7a8fab', fontSize: '.88rem', marginBottom: 36, lineHeight: 1.65 }}>Manage your dry cleaning store from anywhere.</div>
              {['📦 Track every order in real-time', '💰 Auto-calculate bills instantly', '📊 View revenue & analytics', '👔 Manage garment prices', '🔐 Secure & private data'].map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '9px 0', fontSize: '.87rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{f}</div>
              ))}
            </div>
            {/* Right */}
            <div style={{ padding: '56px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '1.7rem', fontWeight: 800, marginBottom: 6 }}>Sign In</div>
              <div style={{ color: '#7a8fab', fontSize: '.85rem', marginBottom: 34 }}>Enter your credentials to open the dashboard</div>
              <div style={{ marginBottom: 18 }}>
                <label style={{ display: 'block', fontSize: '.75rem', fontWeight: 600, color: '#7a8fab', textTransform: 'uppercase', letterSpacing: '.6px', marginBottom: 8 }}>Username</label>
                <input value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} placeholder="admin" style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid #243550', color: '#f0f4ff', padding: '12px 16px', borderRadius: 10, fontFamily: "'DM Sans',sans-serif", fontSize: '.9rem', outline: 'none' }} />
              </div>
              <div style={{ marginBottom: 18 }}>
                <label style={{ display: 'block', fontSize: '.75rem', fontWeight: 600, color: '#7a8fab', textTransform: 'uppercase', letterSpacing: '.6px', marginBottom: 8 }}>Password</label>
                <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} onKeyDown={e => e.key === 'Enter' && handleLogin()} placeholder="••••••••" style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid #243550', color: '#f0f4ff', padding: '12px 16px', borderRadius: 10, fontFamily: "'DM Sans',sans-serif", fontSize: '.9rem', outline: 'none' }} />
              </div>
              <button onClick={handleLogin} disabled={loading} style={{ width: '100%', padding: 13, background: 'linear-gradient(135deg,#4e8ef7,#7b5cf5)', border: 'none', borderRadius: 10, color: '#fff', fontFamily: "'DM Sans',sans-serif", fontSize: '.95rem', fontWeight: 600, cursor: 'pointer' }}>
                {loading ? 'Signing in...' : 'Sign In →'}
              </button>
              <div style={{ textAlign: 'center', marginTop: 14, fontSize: '.76rem', color: '#3a4a61' }}>Default: <span style={{ color: '#4e8ef7', fontWeight: 600 }}>admin</span> / <span style={{ color: '#4e8ef7', fontWeight: 600 }}>admin123</span></div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-28px)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.3} }
        @keyframes cfloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
      `}</style>
    </div>
  );
}
