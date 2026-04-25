import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!form.username || !form.password) return setError('All fields required');
    setLoading(true); setError('');
    try {
      const res = await login(form);
      loginUser(res.data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logo}>🥗 FitFuel</div>
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.sub}>Sign in to your account</p>
        {error && <div style={styles.error}>{error}</div>}
        <input style={styles.input} placeholder="Username"
          value={form.username} onChange={e => setForm({...form, username: e.target.value})} />
        <input style={styles.input} placeholder="Password" type="password"
          value={form.password} onChange={e => setForm({...form, password: e.target.value})}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
        <button style={styles.btn} onClick={handleSubmit} disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
        <p style={styles.foot}>Don't have an account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight:'100vh', display:'flex', alignItems:'center',
               justifyContent:'center', background:'#0f172a' },
  card: { background:'#1e293b', borderRadius:'16px', padding:'40px',
          width:'380px', boxShadow:'0 20px 60px rgba(0,0,0,0.5)' },
  logo: { fontSize:'28px', textAlign:'center', marginBottom:'8px' },
  title: { color:'#f1f5f9', textAlign:'center', margin:'0 0 4px' },
  sub: { color:'#94a3b8', textAlign:'center', fontSize:'14px', marginBottom:'24px' },
  error: { background:'#450a0a', color:'#fca5a5', padding:'10px', borderRadius:'8px',
           fontSize:'13px', marginBottom:'16px' },
  input: { width:'100%', padding:'12px', background:'#0f172a', border:'1px solid #334155',
           borderRadius:'8px', color:'#f1f5f9', fontSize:'14px', marginBottom:'12px',
           boxSizing:'border-box', outline:'none' },
  btn: { width:'100%', padding:'13px', background:'#4ade80', border:'none',
         borderRadius:'8px', color:'#0f172a', fontWeight:'700', fontSize:'15px',
         cursor:'pointer', marginTop:'4px' },
  foot: { color:'#94a3b8', textAlign:'center', fontSize:'13px', marginTop:'16px' },
};
