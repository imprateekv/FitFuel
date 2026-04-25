import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8081',
});

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto logout on 401
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.clear();
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── Auth ──────────────────────────────────────
export const register = (data) => API.post('/api/auth/register', data);
export const login    = (data) => API.post('/api/auth/login', data);

// ── Meals ─────────────────────────────────────
export const getAllMeals      = ()           => API.get('/api/meals');
export const getMealById      = (id)         => API.get(`/api/meals/${id}`);
export const filterMeals      = (diet, goal) => API.get(`/api/meals/filter?dietType=${diet}&fitnessGoal=${goal}`);
export const getMealsByLoc    = (loc)        => API.get(`/api/meals/location?location=${loc}`);

// ── Bookings ──────────────────────────────────
export const bookMeal         = (data)  => API.post('/api/bookings', data);
export const getMyBookings    = ()      => API.get('/api/bookings/my');
export const cancelBooking    = (id)    => API.delete(`/api/bookings/${id}/cancel`);
export const getDailyNutrition = (date) => API.get(`/api/bookings/nutrition?date=${date}`);

// ── AI ────────────────────────────────────────
export const getAIRecommendations = (data) => API.post('/api/ai/recommend', data);

export default API;
