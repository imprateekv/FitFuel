# 🥗 FitFuel — Gym Meal Booking & Nutrition Assistant

![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2-6DB33F?style=for-the-badge&logo=spring-boot)
![Spring AI](https://img.shields.io/badge/Spring_AI-Gemini-4285F4?style=for-the-badge&logo=google)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql)
![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge)

> Built during Software Development Internship at **IIT Kanpur** under Prof. Arnab Bhattacharya

A full-stack AI-powered gym meal booking platform. Athletes can book personalized meals based on fitness goals, diet preferences, location, date, and time — with real-time nutrition tracking and AI-powered recommendations via **Gemini 2.0 Flash**.

---

## ✨ Features

- 🔐 JWT-based authentication with RBAC (Athlete / Admin roles)
- 🍽️ Browse and filter meals by diet type, fitness goal, and location
- 📅 Book meals with date, time, and location preferences
- 📊 Real-time nutrition dashboard — calories, protein, carbs, fats
- 🤖 AI-powered personalized meal recommendations (Spring AI + Gemini)
- 👨‍💼 Admin panel to manage meal catalogue
- ❌ Booking cancellation support

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | Spring Boot 3.2, Spring Security, Spring Data JPA |
| AI | Spring AI + Google Gemini 2.0 Flash |
| Frontend | React.js 18, React Router, Axios |
| Database | MySQL 8.0, Hibernate ORM |
| Security | JWT, BCrypt, RBAC |
| Build | Maven |

---

## 📡 API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register athlete |
| `POST` | `/api/auth/login` | Public | Login |
| `GET` | `/api/meals` | JWT | Get all meals |
| `GET` | `/api/meals/filter` | JWT | Filter by diet & goal |
| `POST` | `/api/bookings` | JWT | Book a meal |
| `GET` | `/api/bookings/my` | JWT | My bookings |
| `GET` | `/api/bookings/nutrition` | JWT | Daily nutrition dashboard |
| `DELETE` | `/api/bookings/{id}/cancel` | JWT | Cancel booking |
| `POST` | `/api/ai/recommend` | JWT | AI meal recommendations |
| `POST` | `/api/admin/meals` | ADMIN | Add meal |

---

## ⚙️ Setup & Run

### Prerequisites
- Java 17+, Maven, MySQL 8.0+, Node.js 18+

### Backend
```bash
git clone https://github.com/imprateekv/fitfuel-meal-booking.git
cd fitfuel-meal-booking/backend

# Create DB
mysql -u root -p -e "CREATE DATABASE fitfuel_db;"

# Set credentials in application.properties
# Add your Gemini API key

mvn spring-boot:run
# Runs at http://localhost:8081
```

### Frontend
```bash
cd frontend
npm install
npm start
# Runs at http://localhost:3000
```

---

## 🤖 AI Recommendation Example

```http
POST /api/ai/recommend
Authorization: Bearer <token>

{
  "fitnessGoal": "MUSCLE_GAIN",
  "dietType": "VEG",
  "currentWeight": 70,
  "targetWeight": 80,
  "additionalPreferences": "I work out in the evening"
}
```

**Response:** Personalized meal plan + suggested meals from the canteen tailored to the athlete's goals.

---

## 👨‍💻 Author

**Prateek Verma** — IIT Kanpur Intern | Java Full Stack Developer
- GitHub: [@imprateekv](https://github.com/imprateekv)
- Email: vermaprateek@gmail.com
