// ── Bookings.js ───────────────────────────────────────────
import React, { useEffect, useState } from 'react';
import { getMyBookings, cancelBooking } from '../services/api';

export function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    try {
      const res = await getMyBookings();
      setBookings(res.data);
    } finally { setLoading(false); }
  };

  const handleCancel = async (id) => {
    await cancelBooking(id);
    fetchBookings();
  };

  return (
    <div style={s.page}>
      <h2 style={s.title}>📅 My Bookings</h2>
      {loading ? <p style={s.grey}>Loading...</p> : bookings.length === 0 ?
        <p style={s.grey}>No bookings yet. Go book a meal!</p> :
        <div style={s.grid}>
          {bookings.map(b => (
            <div key={b.id} style={s.card}>
              <div style={s.top}>
                <span style={s.meal}>{b.mealName}</span>
                <span style={{...s.status,
                  color: b.status==='CONFIRMED' ? '#4ade80' : b.status==='CANCELLED' ? '#f87171' : '#fbbf24'}}>
                  {b.status}
                </span>
              </div>
              <div style={s.info}>📅 {b.bookingDate} at {b.bookingTime}</div>
              <div style={s.info}>📍 {b.location}</div>
              <div style={s.macros}>
                <span>🔥 {b.calories} cal</span>
                <span>💪 {b.protein}g protein</span>
                <span>🌾 {b.carbs}g carbs</span>
              </div>
              {b.status === 'CONFIRMED' &&
                <button style={s.cancelBtn} onClick={() => handleCancel(b.id)}>Cancel</button>}
            </div>
          ))}
        </div>
      }
    </div>
  );
}

const s = {
  page: { padding:'32px', background:'#0f172a', minHeight:'calc(100vh - 60px)' },
  title: { color:'#f1f5f9', marginBottom:'20px' },
  grid: { display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px,1fr))', gap:'16px' },
  card: { background:'#1e293b', borderRadius:'12px', padding:'20px' },
  top: { display:'flex', justifyContent:'space-between', marginBottom:'10px' },
  meal: { color:'#f1f5f9', fontWeight:'600', fontSize:'15px' },
  status: { fontSize:'13px', fontWeight:'500' },
  info: { color:'#94a3b8', fontSize:'13px', marginBottom:'6px' },
  macros: { display:'flex', gap:'10px', color:'#cbd5e1', fontSize:'12px',
            flexWrap:'wrap', margin:'10px 0' },
  cancelBtn: { width:'100%', padding:'8px', background:'#ef4444', border:'none',
               borderRadius:'8px', color:'#fff', cursor:'pointer', marginTop:'4px' },
  grey: { color:'#94a3b8' },
};

export default Bookings;
