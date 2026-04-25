import React, { useEffect, useState } from 'react';
import { getAllMeals, filterMeals, bookMeal } from '../services/api';

export default function Meals() {
  const [meals, setMeals]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [diet, setDiet]       = useState('');
  const [goal, setGoal]       = useState('');
  const [msg, setMsg]         = useState('');

  useEffect(() => { fetchMeals(); }, []);

  const fetchMeals = async () => {
    try {
      const res = await getAllMeals();
      setMeals(res.data);
    } finally { setLoading(false); }
  };

  const handleFilter = async () => {
    if (!diet || !goal) return fetchMeals();
    const res = await filterMeals(diet, goal);
    setMeals(res.data);
  };

  const handleBook = async (mealId) => {
    try {
      await bookMeal({
        mealId,
        bookingDate: new Date().toISOString().split('T')[0],
        bookingTime: '12:00:00',
        location: 'GYM_CANTEEN',
      });
      setMsg('✅ Meal booked successfully!');
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      setMsg('❌ Booking failed: ' + (err.response?.data?.error || 'Error'));
      setTimeout(() => setMsg(''), 3000);
    }
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>🍽️ Available Meals</h2>
      {msg && <div style={styles.msg}>{msg}</div>}
      <div style={styles.filters}>
        <select style={styles.select} value={diet} onChange={e => setDiet(e.target.value)}>
          <option value="">All Diets</option>
          <option value="VEG">🥦 Vegetarian</option>
          <option value="NON_VEG">🍗 Non-Veg</option>
          <option value="VEGAN">🌱 Vegan</option>
        </select>
        <select style={styles.select} value={goal} onChange={e => setGoal(e.target.value)}>
          <option value="">All Goals</option>
          <option value="MUSCLE_GAIN">💪 Muscle Gain</option>
          <option value="WEIGHT_LOSS">🔥 Weight Loss</option>
          <option value="MAINTENANCE">⚖️ Maintenance</option>
        </select>
        <button style={styles.btn} onClick={handleFilter}>Filter</button>
        <button style={{...styles.btn, background:'#475569'}} onClick={fetchMeals}>Reset</button>
      </div>
      {loading ? <p style={styles.grey}>Loading meals...</p> : (
        <div style={styles.grid}>
          {meals.length === 0 ? <p style={styles.grey}>No meals found.</p> :
           meals.map(meal => (
            <div key={meal.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <span style={styles.mealName}>{meal.name}</span>
                <span style={styles.price}>₹{meal.price}</span>
              </div>
              <p style={styles.desc}>{meal.description}</p>
              <div style={styles.macros}>
                <span style={styles.macro}>🔥 {meal.calories} cal</span>
                <span style={styles.macro}>💪 {meal.protein}g protein</span>
                <span style={styles.macro}>🌾 {meal.carbs}g carbs</span>
                <span style={styles.macro}>🥑 {meal.fats}g fats</span>
              </div>
              <div style={styles.tags}>
                <span style={styles.tag}>{meal.dietType}</span>
                <span style={styles.tag}>{meal.fitnessGoalTag}</span>
                <span style={styles.tag}>{meal.category}</span>
              </div>
              <button style={styles.bookBtn} onClick={() => handleBook(meal.id)}>
                Book Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { padding:'32px', background:'#0f172a', minHeight:'calc(100vh - 60px)' },
  title: { color:'#f1f5f9', marginBottom:'20px' },
  msg: { background:'#1e293b', color:'#4ade80', padding:'12px', borderRadius:'8px',
         marginBottom:'16px', fontSize:'14px' },
  filters: { display:'flex', gap:'10px', marginBottom:'24px', flexWrap:'wrap' },
  select: { padding:'10px', background:'#1e293b', border:'1px solid #334155',
            borderRadius:'8px', color:'#f1f5f9', fontSize:'13px' },
  btn: { padding:'10px 18px', background:'#3b82f6', border:'none', borderRadius:'8px',
         color:'#fff', cursor:'pointer', fontSize:'13px' },
  grid: { display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))', gap:'16px' },
  card: { background:'#1e293b', borderRadius:'12px', padding:'20px' },
  cardHeader: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'8px' },
  mealName: { color:'#f1f5f9', fontWeight:'600', fontSize:'15px' },
  price: { color:'#4ade80', fontWeight:'700', fontSize:'15px' },
  desc: { color:'#94a3b8', fontSize:'13px', marginBottom:'12px', lineHeight:'1.5' },
  macros: { display:'flex', flexWrap:'wrap', gap:'6px', marginBottom:'10px' },
  macro: { background:'#0f172a', color:'#cbd5e1', padding:'4px 8px',
           borderRadius:'6px', fontSize:'12px' },
  tags: { display:'flex', gap:'6px', marginBottom:'12px', flexWrap:'wrap' },
  tag: { background:'#1d4ed8', color:'#bfdbfe', padding:'3px 8px',
         borderRadius:'20px', fontSize:'11px' },
  bookBtn: { width:'100%', padding:'10px', background:'#4ade80', border:'none',
             borderRadius:'8px', color:'#0f172a', fontWeight:'700', cursor:'pointer' },
  grey: { color:'#94a3b8' },
};
