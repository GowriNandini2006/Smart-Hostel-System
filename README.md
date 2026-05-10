# Smart Hostel Complaint Management System

A full-stack web application for managing hostel student complaints digitally, built for Smart India Hackathon (SIH) level project submission.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-v14+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4.4+-green.svg)](https://www.mongodb.com/)

## 🎯 Project Overview

The Smart Hostel Complaint Management System digitizes hostel complaint registration, enables real-time tracking, improves communication between students and hostel administration, and provides analytics for decision-making.

## 📚 Quick Links

- [Quick Start Guide](QUICK_START.md) - Get started in 5 minutes
- [Setup Guide](SETUP_GUIDE.md) - Detailed installation instructions
- [API Documentation](API_DOCUMENTATION.md) - Complete API reference
- [Deployment Guide](DEPLOYMENT.md) - Production deployment steps
- [Architecture](ARCHITECTURE.md) - System architecture details
- [Features List](FEATURES.md) - Complete feature documentation
- [Project Summary](PROJECT_SUMMARY.md) - Comprehensive overview

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Axios
- React Router
- Chart.js

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Cloudinary (Image Upload)
- Socket.io (Real-time Updates)

## 👥 User Roles

### Student
- Register/Login
- Submit complaints with images
- Track complaint status
- View complaint history

### Admin/Warden
- Manage all complaints
- Assign complaints to workers
- Update complaint status
- Filter and search complaints
- View analytics dashboard

## ✨ Features

1. **Complaint Registration** - Form with categories, description, and image upload
2. **Complaint Tracking** - Real-time status updates and timeline
3. **Admin Dashboard** - Manage all complaints with filters
4. **Analytics Dashboard** - Charts showing trends and statistics
5. **Notification System** - Status change notifications
6. **Image Upload** - Cloudinary integration
7. **Role-based Access** - JWT authentication with protected routes

## 📁 Project Structure

```
smart-hostel-complaint-system/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── config/
│   ├── utils/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── utils/
│   │   └── App.js
│   └── public/
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- Cloudinary account (optional)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
npm install
```

2. Create `.env` file:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
NODE_ENV=development
```

3. Start backend server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
npm install
```

2. Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

3. Start frontend:
```bash
npm start
```

## 📊 Database Schema

### User Schema
- name
- email
- password (hashed)
- role (student/admin)
- roomNumber
- hostelName

### Complaint Schema
- userId
- studentName
- roomNumber
- hostelName
- category
- description
- image
- status (Pending/In Progress/Resolved)
- createdAt
- updatedAt

## 🔐 Security Features

- JWT authentication
- Password hashing with bcrypt
- Role-based authorization
- Input validation
- Protected routes
- Environment variables

## 🌐 API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Complaints
- POST `/api/complaints` - Create complaint
- GET `/api/complaints` - Get all complaints (admin) or user complaints (student)
- GET `/api/complaints/:id` - Get single complaint
- PUT `/api/complaints/:id` - Update complaint status
- DELETE `/api/complaints/:id` - Delete complaint

### Analytics
- GET `/api/analytics/stats` - Get complaint statistics

### Upload
- POST `/api/upload` - Upload image to Cloudinary

## 🚀 Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables
4. Deploy

### Backend (Render)
1. Push code to GitHub
2. Create new Web Service on Render
3. Set environment variables
4. Deploy

### Database (MongoDB Atlas)
1. Create cluster on MongoDB Atlas
2. Get connection string
3. Add to environment variables

## 📈 Analytics Features

- Total complaints count
- Pending vs Resolved ratio
- Category-wise distribution
- Monthly trends
- Response time metrics

## 🎨 UI Features

- Clean dashboard UI
- Sidebar navigation
- Responsive layout
- Status color indicators:
  - 🔴 Red → Pending
  - 🟡 Yellow → In Progress
  - 🟢 Green → Resolved

## 📱 Pages

- Home
- Login/Register
- Student Dashboard
- Admin Dashboard
- Complaint Form
- Complaint Details
- Analytics Page

## 🤝 Contributing

This project is built for educational purposes and SIH submission.

## 📄 License

MIT License

## 👨‍💻 Author

Built for Smart India Hackathon

## 📞 Support

For issues and queries, please create an issue in the repository.
