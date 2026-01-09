# MindBridge – Circles of Support (Web)

MindBridge is a web application designed to provide a safe and structured digital space for individuals to reflect on their mental wellbeing, connect with supportive communities, and share experiences. Inspired by the idea of “circles of support,” the platform combines journaling, daily mood tracking, and community-driven discussions into a single cohesive experience.

---

##  Features

- **User Authentication & Profiles**
  - Secure user registration and login using JWT authentication
  - Editable user profiles with display name, bio, and interests

- **Dashboard**
  - Personalized dashboard with quick access to moods, journals, and circles
  - Displays recent activity for better engagement

- **Circles (Community Groups)**
  - Create and join public or private circles
  - Circle-based access control for posts and discussions

- **Circle Feed**
  - Members can create posts and comment within their circles
  - Permissions ensure only circle members can interact

- **Daily Mood Tracking**
  - Users can log one mood per day (Good, Neutral, Bad)
  - Today's mood can be updated, with a complete mood history view

- **Journal Entries**
  - Personal journal entries with visibility control (private or public)
  - Chronological view of past entries

- **Search & Discovery**
  - Search public circles by title and tags

- **Notifications**
  - In-app notifications for interactions such as comments on user posts

- **Security & Access Control**
  - Protected routes and APIs using JWT middleware
  - Backend-enforced validation and permission checks

- **Responsive UI**
  - Clean and responsive user interface built with modern web technologies

---

## 🛠 Tech Stack

**Frontend**
- React
- React Router
- Axios
- Tailwind CSS

**Backend**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication

---
##  Project Structure
mindbridge/
│
├── client/ # React frontend
│ ├── src/
│ │ ├── pages/
│ │ ├── components/
│ │ ├── api/
│ │ └── context/
│
├── server/ # Express backend
│ ├── models/
│ ├── controllers/
│ ├── routes/
│ └── middleware/
│
└── README.md

## ⚙️ Setup Instructions

### 1. Clone the repository
```
git clone https://github.com/your-username/mindbridge.git
cd mindbridge
```
### 2. Backend setup
```
cd server
npm install
npm run dev
```
Create a .env file in server/ with:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```
### 3. Frontend setup
```
cd client
npm install
npm run dev
```

## Purpose & Learning Outcomes
MindBridge was built to explore how thoughtful backend design, secure authentication, and structured community systems can support mental wellbeing applications. The project emphasizes backend-driven validation, clean API design, and simple yet effective user experience
