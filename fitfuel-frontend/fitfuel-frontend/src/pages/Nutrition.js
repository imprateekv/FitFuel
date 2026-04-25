import React, { useState, useEffect } from 'react';
import { getDailyNutrition } from '../services/api';

export default function Nutrition() {
  const today = new Date().toISOString().split('T')[0];
  const [date, setDate]       = useState(today);
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchNutrition(); }, [date]);

  const fetchNutrition = async () => {
    setLoading(true);
    try {
      const res = await getDailyNutrition(date);
      setData(res.data);
    } catch { setData(null); }
    finally { setLoading(false); }
  };

  const bar = (val, max, color) => (
    <div style={{ background:'#0f172a', borderRadius:'6px', height:'10px', marginTop:'4px' }}>
      <div style={{ width:`${Math.min((val/max)*100, 100)}%`,
                    background:color, height:'10px', borderRadius:'6px', transition:'width 0.4s' }} />
    </div>
  );

  return (
    <div style={st.page}>
      <h2 style={st.title}>📊 Nutrition Tracker</h2>
      <div style={st.dateRow}>
        <input type="date" value={date} max={today}
          onChange={e => setDate(e.target.value)} style={st.datePicker} />
      </div>
      {loading ? <p style={st.grey}>Loading...</p> : !data ?
        <p style={st.grey}>No data for this date.</p> : (
        <>
          <div style={st.grid}>
            {[
              { label:'Calories',  val:data.totalCalories, unit:'kcal', max:2500, color:'#f59e0b' },
              { label:'Protein',   val:data.totalProtein,  unit:'g',    max:180,  color:'#3b82f6' },
              { label:'Carbs',     val:data.totalCarbs,    unit:'g',    max:300,  color:'#8b5cf6' },
              { label:'Fats',      val:data.totalFats,     unit:'g',    max:80,   color:'#10b981' },
            ].map(m => (
              <div key={m.label} style={st.macroCard}>
                <div style={st.macroLabel}>{m.label}</div>
                <div style={{...st.macroVal, color:m.color}}>
                  {m.val?.toFixed(1)} <span style={st.unit}>{m.unit}</span>
                </div>
                {bar(m.val, m.max, m.color)}
              </div>
            ))}
          </div>
          <h3 style={st.sub}>Meals Today ({data.totalMeals})</h3>
          {data.meals?.map(b => (
            <div key={b.id} style={st.row}>
              <span style={st.mealName}>{b.mealName}</span>
              <div style={st.pillRow}>
                <span style={st.pill}>🔥 {b.calories} cal</span>
                <span style={st.pill}>💪 {b.protein}g</span>
                <span style={st.pill}>{b.bookingTime}</span>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

const st = {
  page: { padding:'32px', background:'#0f172a', minHeight:'calc(100vh - 60px)' },
  title: { color:'#f1f5f9', marginBottom:'16px' },
  dateRow: { marginBottom:'24px' },
  datePicker: { padding:'10px', background:'#1e293b', border:'1px solid #334155',
                borderRadius:'8px', color:'#f1f5f9', fontSize:'14px' },
  grid: { display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px,1fr))',
          gap:'16px', marginBottom:'32px' },
  macroCard: { background:'#1e293b', borderRadius:'12px', padding:'20px' },
  macroLabel: { color:'#94a3b8', fontSize:'13px', marginBottom:'6px' },
  macroVal: { fontSize:'26px', fontWeight:'700', marginBottom:'8px' },
  unit: { fontSize:'14px', fontWeight:'400', color:'#94a3b8' },
  sub: { color:'#f1f5f9', marginBottom:'14px' },
  row: { background:'#1e293b', borderRadius:'10px', padding:'14px 18px',
         marginBottom:'10px', display:'flex', justifyContent:'space-between',
         alignItems:'center', flexWrap:'wrap', gap:'10px' },
  mealName: { color:'#f1f5f9', fontWeight:'500', fontSize:'14px' },
  pillRow: { display:'flex', gap:'8px' },
  pill: { background:'#0f172a', color:'#cbd5e1', padding:'4px 10px',
          borderRadius:'20px', fontSize:'12px' },
  grey: { color:'#94a3b8' },
};
