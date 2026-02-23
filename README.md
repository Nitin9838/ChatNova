# 🚀 ChatNova

<p align="center">
  <b>Modern Real-Time Messaging Platform</b>
  <br><br>
  Built with MERN Stack + Socket.IO
</p>

---

## 🌐 Live Demo

🔗 https://your-deployment-link.com

---

## 📌 Project Overview

ChatNova is a modern real-time messaging application built using the MERN stack (MongoDB, Express.js, React.js, Node.js) with Socket.IO for real-time communication.

The platform supports:

- Secure authentication (JWT + bcrypt)
- Private and group messaging
- Real-time notifications
- Responsive UI built with Tailwind CSS

This project demonstrates full-stack architecture, real-time system design, secure authentication practices, and scalable folder structure.

---

## 📸 Screenshots

### 🔐 User Authentication – Sign In Interface
<img width="1913" height="875" alt="Screenshot 2026-02-22 183410" src="https://github.com/user-attachments/assets/ae432362-a5d1-47ec-ba06-4649a75cbff8" />


### 💬 Real-Time Chat Dashboard
<img width="1919" height="877" alt="Screenshot 2026-02-22 184407" src="https://github.com/user-attachments/assets/64ad41b5-24d5-4e78-8cc0-c47a5c1b7c87" />


### 🗨️ One-to-One Messaging Interface
<img width="1919" height="877" alt="Screenshot 2026-02-22 184407" src="https://github.com/user-attachments/assets/64ad41b5-24d5-4e78-8cc0-c47a5c1b7c87" />

### 👥 Create Group Chat Interface


## 🛠 Tech Stack

### 🔹 Frontend
- React.js
- Redux Toolkit
- Tailwind CSS
- React Router
- React Toastify
- Socket.IO Client

### 🔹 Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcrypt.js
- Socket.IO

---

## ✨ Core Features

### 🔐 Authentication
- Secure Sign Up
- Secure Sign In
- JWT-based authentication
- Password hashing with bcrypt

### 💬 Real-Time Messaging
- Instant private messaging
- Real-time message updates
- Typing indicators
- Socket-based communication

### 👥 Group Chats
- Create group chats
- Add / remove members
- Admin controls

### 🔔 Notifications
- Real-time message alerts
- Unread message indicators

### 🗂 State Management
- Global state using Redux Toolkit
- Optimized UI re-rendering

### 📱 Responsive UI
- Mobile-friendly layout
- Clean, modern interface
- Tailwind utility-first design

---

## 🏗 Architecture

Client (React + Redux)
↓
REST API (Express)
↓
MongoDB Database
↓
Socket.IO (Real-time Layer)


## 📂 Project Structure
ChatNova
├── frontend
│ ├── src
│ │ ├── components
│ │ ├── pages
│ │ ├── redux
│ │ ├── socket
│ │ └── utils
│
├── backend
│ ├── config
│ ├── controllers
│ ├── middlewares
│ ├── models
│ ├── routes
│ └── server.js
│
└── README.md

## ⚙️ Installation Guide

### 1️⃣ Clone Repository

git clone https://github.com/Nitin9838/ChatNova.git

cd ChatNova

### 2️⃣ Install Dependencies

Frontend:


cd frontend
npm install


Backend:


cd backend
npm install


### 3️⃣ Configure Environment Variables

Create `.env` in **frontend**:


VITE_BACKEND_URL=http://localhost:5000


Create `.env` in **backend**:


FRONTEND_URL=http://localhost:5173

MONGODB_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_super_secure_secret_key


### 4️⃣ Run Application

Backend:


npm start


Frontend:


npm run dev


Open:


http://localhost:5173


---

## 🔒 Security Practices

- Password hashing using bcrypt
- JWT authentication
- Environment variable protection
- CORS configuration
- Protected API routes

---

## 🚀 Future Improvements

- Online / Offline status
- Read receipts
- Media sharing
- Dark mode toggle
- Docker containerization
- AWS / Render deployment

---

## 👨‍💻 Author

**Nitin Rajput**  
B.Tech Computer Science Engineering  
Full-Stack Developer  

🔗 LinkedIn: https://www.linkedin.com/in/nitinrajput8389/  
🔗 GitHub: https://github.com/Nitin9838  

---

## 📜 License

MIT License © 2026 Nitin Rajput

---

## 💡 Why ChatNova?

This project demonstrates:

- Full-stack MERN architecture
- Real-time communication systems
- Secure authentication implementation
- Scalable chat system design
- Production-grade folder structure
- Clean UI/UX principles
