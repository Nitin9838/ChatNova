🚀 ChatNova
<p align="center"> <b>Modern Real-Time Messaging Platform</b> <br><br> Built with MERN Stack + Socket.IO </p>
ChatNova — Real-Time MERN Chat Application
🌐 Live Demo

Add your deployed link here

https://your-deployment-link.com

📌 Project Overview

ChatNova is a modern real-time messaging application built using the MERN stack (MongoDB, Express.js, React.js, Node.js) with Socket.IO for real-time communication.

The platform supports secure authentication, private and group messaging, real-time notifications, and a fully responsive UI built with Tailwind CSS.

This project demonstrates full-stack architecture, state management, real-time systems, and secure authentication practices.

🛠 Tech Stack
🔹 Frontend

React.js

Redux Toolkit

Tailwind CSS

React Router

React Toastify

Socket.IO Client

🔹 Backend

Node.js

Express.js

MongoDB (Mongoose)

JWT Authentication

bcrypt.js

Socket.IO

✨ Core Features
🔐 Authentication

Secure Sign Up

Secure Sign In

JWT-based authentication

Password hashing with bcrypt

💬 Real-Time Messaging

Instant private messaging

Real-time message updates

Socket-based communication

Typing indicators

👥 Group Chats

Create group chats

Add / remove members

Admin controls

🔔 Notifications

Real-time message alerts

Sound notifications

Unread message indicators

🗂 State Management

Global state management using Redux Toolkit

Optimized UI updates

📱 Responsive UI

Mobile-friendly layout

Modern clean interface

Tailwind CSS utility design

🏗 Architecture
Client (React + Redux)
        ↓
REST API (Express)
        ↓
MongoDB Database
        ↓
Socket.IO (Real-time Layer)

📂 Project Structure

ChatNova
├── frontend
│   ├── public
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   ├── pages
│   │   ├── redux
│   │   ├── socket
│   │   ├── utils
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middlewares
│   ├── models
│   ├── routes
│   ├── server.js
│   └── package.json
│
└── README.md

⚙️ Installation Guide
1️⃣ Clone Repository
git clone https://github.com/YOUR_USERNAME/ChatNova.git
cd ChatNova

2️⃣ Install Dependencies

Frontend:

cd frontend
npm install


Backend:

cd backend
npm install

3️⃣ Configure Environment Variables

Create .env file inside frontend:

VITE_BACKEND_URL=http://localhost:5000


Create .env file inside backend:

FRONTEND_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_super_secure_secret_key

4️⃣ Run the Application

Backend:

npm start


Frontend:

npm run dev

5️⃣ Open in Browser
http://localhost:5173

🔒 Security Practices Implemented

Password hashing using bcrypt

JWT token authentication

Environment variable protection

CORS configuration

Protected routes

🚀 Future Improvements

Online / Offline user status

Message read receipts

Media sharing

Dark mode toggle

Deployment on AWS / Render / Vercel

Docker containerization

👨‍💻 Author

Nitin Rajput
B.Tech Computer Science Engineering
Full-Stack Developer

LinkedIn: https://www.linkedin.com/in/nitinrajput8389/

GitHub: https://github.com/Nitin9838

📜 License

MIT License
Copyright (c) 2026 Nitin Rajput

💡 Why ChatNova?

This project demonstrates:

Full-stack MERN architecture

Real-time system design

Secure authentication implementation

Scalable chat system architecture

Production-style folder structure

Clean UI/UX practices
