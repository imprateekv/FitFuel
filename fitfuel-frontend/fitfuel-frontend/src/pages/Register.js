import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({
    username:'', email:'', password:'', weight:'', height:'',
    fitnessGoal:'MUSCLE_GAIN', dietType:'VEG'
  });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!form.username || !form.email || !form.password)
      return setError('Username, email, and password are required');
    setLoading(true); setError('');
    try {
      const res = await register(form);
      loginUser(res.data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally { setLoading(false); }
  };

  const f = (k, v) => setForm({ ...form, [k]: v });

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logo}>🥗 FitFuel</div>
        <h2 style={styles.title}>Create Account</h2>
        {error && <div style={styles.error}>{error}</div>}
        <input style={styles.input} placeholder="Username"
          value={form.username} onChange={e => f('username', e.target.value)} />
        <input style={styles.input} placeholder="Email" type="email"
          value={form.email} onChange={e => f('email', e.target.value)} />
        <input style={styles.input} placeholder="Password (min 6 chars)" type="password"
          value={form.password} onChange={e => f('password', e.target.value)} />
        <div style={styles.row}>
          <input style={{...styles.input, flex:1}} placeholder="Weight (kg)"
            type="number" value={form.weight} onChange={e => f('weight', e.target.value)} />
          <input style={{...styles.input, flex:1}} placeholder="Height (cm)"
            type="number" value={form.height} onChange={e => f('height', e.target.value)} />
        </div>
        <select style={styles.input} value={form.fitnessGoal}
          onChange={e => f('fitnessGoal', e.target.value)}>
          <option value="MUSCLE_GAIN">💪 Muscle Gain</option>
          <option value="WEIGHT_LOSS">🔥 Weight Loss</option>
          <option value="MAINTENANCE">⚖️ Maintenance</option>
        </select>
        <select style={styles.input} value={form.dietType}
          onChange={e => f('dietType', e.target.value)}>
          <option value="VEG">🥦 Vegetarian</option>
          <option value="NON_VEG">🍗 Non-Vegetarian</option>
          <option value="VEGAN">🌱 Vegan</option>
        </select>
        <button style={styles.btn} onClick={handleSubmit} disabled={loading}>
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
        <p style={styles.foot}>Already have an account? <Link to="/login">Sign In</Link></p>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight:'100vh', display:'flex', alignItems:'center',
               justifyContent:'center', background:'#0f172a', padding:'20px' },
  card: { background:'#1e293b', borderRadius:'16px', padding:'36px',
          width:'420px', boxShadow:'0 20px 60px rgba(0,0,0,0.5)' },
  logo: { fontSize:'26px', textAlign:'center', marginBottom:'6px' },
  title: { color:'#f1f5f9', textAlign:'center', margin:'0 0 20px' },
  error: { background:'#450a0a', color:'#fca5a5', padding:'10px', borderRadius:'8px',
           fontSize:'13px', marginBottom:'14px' },
  input: { width:'100%', padding:'11px', background:'#0f172a', border:'1px solid #334155',
           borderRadius:'8px', color:'#f1f5f9', fontSize:'14px', marginBottom:'10px',
           boxSizing:'border-box', outline:'none' },
  row: { display:'flex', gap:'10px' },
  btn: { width:'100%', padding:'13px', background:'#4ade80', border:'none',
         borderRadius:'8px', color:'#0f172a', fontWeight:'700', fontSize:'15px',
         cursor:'pointer', marginTop:'6px' },
  foot: { color:'#94a3b8', textAlign:'center', fontSize:'13px', marginTop:'14px' },
};
