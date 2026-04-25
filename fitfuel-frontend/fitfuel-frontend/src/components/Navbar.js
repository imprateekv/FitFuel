import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>🥗 FitFuel</div>
      <div style={styles.links}>
        <Link to="/"             style={styles.link}>Dashboard</Link>
        <Link to="/meals"        style={styles.link}>Meals</Link>
        <Link to="/bookings"     style={styles.link}>My Bookings</Link>
        <Link to="/nutrition"    style={styles.link}>Nutrition</Link>
        <Link to="/ai-recommend" style={styles.link}>🤖 AI Recommend</Link>
      </div>
      <div style={styles.right}>
        <span style={styles.username}>👤 {user?.username}</span>
        <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
      </div>
    </nav>
  );
}

const styles = {
  nav: { display:'flex', alignItems:'center', justifyContent:'space-between',
         background:'#1a1a2e', color:'#fff', padding:'0 24px', height:'60px' },
  brand: { fontSize:'20px', fontWeight:'700', color:'#4ade80' },
  links: { display:'flex', gap:'20px' },
  link: { color:'#cbd5e1', textDecoration:'none', fontSize:'14px', fontWeight:'500' },
  right: { display:'flex', alignItems:'center', gap:'14px' },
  username: { color:'#94a3b8', fontSize:'14px' },
  logoutBtn: { background:'#ef4444', color:'#fff', border:'none', borderRadius:'6px',
               padding:'6px 14px', cursor:'pointer', fontSize:'13px' },
};
