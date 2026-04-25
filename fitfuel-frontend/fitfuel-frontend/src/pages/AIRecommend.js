import React, { useState } from 'react';
import { getAIRecommendations } from '../services/api';

export default function AIRecommend() {
  const [form, setForm] = useState({
    fitnessGoal: 'MUSCLE_GAIN', dietType: 'VEG',
    currentWeight: '', targetWeight: '', additionalPreferences: ''
  });
  const [result, setResult]   = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const handleSubmit = async () => {
    setLoading(true); setError(''); setResult(null);
    try {
      const res = await getAIRecommendations(form);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.error || 'AI service unavailable. Check your Gemini API key.');
    } finally { setLoading(false); }
  };

  const f = (k, v) => setForm({ ...form, [k]: v });

  return (
    <div style={st.page}>
      <h2 style={st.title}>🤖 AI Meal Recommendations</h2>
      <p style={st.sub}>Powered by Gemini 2.0 Flash via Spring AI</p>

      <div style={st.card}>
        <div style={st.row2}>
          <div style={st.field}>
            <label style={st.label}>Fitness Goal</label>
            <select style={st.input} value={form.fitnessGoal}
              onChange={e => f('fitnessGoal', e.target.value)}>
              <option value="MUSCLE_GAIN">💪 Muscle Gain</option>
              <option value="WEIGHT_LOSS">🔥 Weight Loss</option>
              <option value="MAINTENANCE">⚖️ Maintenance</option>
            </select>
          </div>
          <div style={st.field}>
            <label style={st.label}>Diet Type</label>
            <select style={st.input} value={form.dietType}
              onChange={e => f('dietType', e.target.value)}>
              <option value="VEG">🥦 Vegetarian</option>
              <option value="NON_VEG">🍗 Non-Vegetarian</option>
              <option value="VEGAN">🌱 Vegan</option>
            </select>
          </div>
        </div>
        <div style={st.row2}>
          <div style={st.field}>
            <label style={st.label}>Current Weight (kg)</label>
            <input style={st.input} type="number" placeholder="e.g. 75"
              value={form.currentWeight} onChange={e => f('currentWeight', e.target.value)} />
          </div>
          <div style={st.field}>
            <label style={st.label}>Target Weight (kg)</label>
            <input style={st.input} type="number" placeholder="e.g. 80"
              value={form.targetWeight} onChange={e => f('targetWeight', e.target.value)} />
          </div>
        </div>
        <div style={st.field}>
          <label style={st.label}>Additional Preferences</label>
          <textarea style={{...st.input, height:'80px', resize:'vertical'}}
            placeholder="e.g. I work out in the evening, allergic to nuts..."
            value={form.additionalPreferences}
            onChange={e => f('additionalPreferences', e.target.value)} />
        </div>
        <button style={st.btn} onClick={handleSubmit} disabled={loading}>
          {loading ? '🤖 Generating...' : '🚀 Get AI Recommendations'}
        </button>
      </div>

      {error && <div style={st.error}>{error}</div>}

      {result && (
        <div style={st.result}>
          <h3 style={st.resTitle}>🤖 AI Recommendation</h3>
          <div style={st.aiText}>{result.recommendation}</div>

          {result.suggestedMeals?.length > 0 && (
            <>
              <h3 style={{...st.resTitle, marginTop:'24px'}}>🍽️ Suggested Meals</h3>
              <div style={st.mealGrid}>
                {result.suggestedMeals.map(m => (
                  <div key={m.id} style={st.mealCard}>
                    <div style={st.mealName}>{m.name}</div>
                    <div style={st.mealMacros}>
                      🔥 {m.calories} cal &nbsp;|&nbsp; 💪 {m.protein}g protein
                    </div>
                    <div style={st.mealPrice}>₹{m.price}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

const st = {
  page: { padding:'32px', background:'#0f172a', minHeight:'calc(100vh - 60px)' },
  title: { color:'#f1f5f9', marginBottom:'4px' },
  sub: { color:'#94a3b8', fontSize:'14px', marginBottom:'24px' },
  card: { background:'#1e293b', borderRadius:'16px', padding:'28px', marginBottom:'24px' },
  row2: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px', marginBottom:'16px' },
  field: { display:'flex', flexDirection:'column', gap:'6px' },
  label: { color:'#94a3b8', fontSize:'13px', fontWeight:'500' },
  input: { padding:'11px', background:'#0f172a', border:'1px solid #334155',
           borderRadius:'8px', color:'#f1f5f9', fontSize:'14px',
           boxSizing:'border-box', outline:'none', width:'100%' },
  btn: { width:'100%', padding:'14px', background:'#10b981', border:'none',
         borderRadius:'10px', color:'#fff', fontWeight:'700', fontSize:'15px',
         cursor:'pointer', marginTop:'8px' },
  error: { background:'#450a0a', color:'#fca5a5', padding:'14px',
           borderRadius:'10px', fontSize:'14px' },
  result: { background:'#1e293b', borderRadius:'16px', padding:'28px' },
  resTitle: { color:'#4ade80', marginBottom:'14px' },
  aiText: { color:'#cbd5e1', lineHeight:'1.8', fontSize:'14px',
            whiteSpace:'pre-wrap', background:'#0f172a', padding:'16px',
            borderRadius:'10px', borderLeft:'3px solid #10b981' },
  mealGrid: { display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px,1fr))', gap:'12px' },
  mealCard: { background:'#0f172a', borderRadius:'10px', padding:'16px' },
  mealName: { color:'#f1f5f9', fontWeight:'600', marginBottom:'6px' },
  mealMacros: { color:'#94a3b8', fontSize:'12px', marginBottom:'6px' },
  mealPrice: { color:'#4ade80', fontWeight:'700' },
};
