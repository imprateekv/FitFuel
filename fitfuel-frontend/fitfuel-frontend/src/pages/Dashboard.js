import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const cards = [
    { icon:'🍽️', title:'Browse Meals',      sub:'Find meals by diet & goal',  path:'/meals',        color:'#3b82f6' },
    { icon:'📅', title:'My Bookings',       sub:'View & manage bookings',     path:'/bookings',     color:'#8b5cf6' },
    { icon:'📊', title:'Nutrition Tracker', sub:'Daily macro dashboard',      path:'/nutrition',    color:'#f59e0b' },
    { icon:'🤖', title:'AI Recommend',      sub:'Personalized meal plans',    path:'/ai-recommend', color:'#10b981' },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1 style={styles.welcome}>Welcome back, <span style={styles.name}>{user?.username}</span> 💪</h1>
        <p style={styles.sub}>Your personalized gym nutrition assistant is ready.</p>
      </div>
      <div style={styles.grid}>
        {cards.map(c => (
          <div key={c.path} style={{...styles.card, borderTop:`3px solid ${c.color}`}}
               onClick={() => navigate(c.path)}>
            <div style={styles.icon}>{c.icon}</div>
            <div style={styles.cardTitle}>{c.title}</div>
            <div style={styles.cardSub}>{c.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: { padding:'40px', background:'#0f172a', minHeight:'calc(100vh - 60px)' },
  hero: { marginBottom:'40px' },
  welcome: { color:'#f1f5f9', fontSize:'28px', margin:'0 0 8px' },
  name: { color:'#4ade80' },
  sub: { color:'#94a3b8', fontSize:'16px', margin:0 },
  grid: { display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:'20px' },
  card: { background:'#1e293b', borderRadius:'12px', padding:'28px', cursor:'pointer',
          transition:'transform 0.2s', ':hover':{ transform:'translateY(-4px)' } },
  icon: { fontSize:'36px', marginBottom:'12px' },
  cardTitle: { color:'#f1f5f9', fontSize:'17px', fontWeight:'600', marginBottom:'6px' },
  cardSub: { color:'#94a3b8', fontSize:'13px' },
};
