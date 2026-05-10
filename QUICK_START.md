# Quick Start Guide

Get the Smart Hostel Complaint Management System up and running in 5 minutes!

## Prerequisites

- Node.js installed (v14+)
- MongoDB installed or MongoDB Atlas account

## Installation

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd smart-hostel-complaint-system

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment

#### Backend (.env)
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hostel-complaints
JWT_SECRET=your_secret_key_min_32_characters_long
NODE_ENV=development
```

#### Frontend (.env)
```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Start the Application

#### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

#### Terminal 2 - Frontend
```bash
cd frontend
npm start
```

### 4. Access the Application

Open your browser and go to: **http://localhost:3000**

## Test Accounts

### Create Student Account
1. Click "Register"
2. Fill in:
   - Name: Test Student
   - Email: student@test.com
   - Password: password123
   - Role: Student
   - Room: 101
   - Hostel: Hostel A
3. Click "Create account"

### Create Admin Account
1. Click "Register"
2. Fill in:
   - Name: Test Admin
   - Email: admin@test.com
   - Password: password123
   - Role: Admin/Warden
3. Click "Create account"

## Quick Test

### As Student:
1. Login with student@test.com
2. Click "New Complaint"
3. Select category: "Electricity"
4. Enter description: "Power outage in room"
5. Submit complaint
6. View in "My Complaints"

### As Admin:
1. Login with admin@test.com
2. View dashboard statistics
3. Go to "All Complaints"
4. Click on a complaint
5. Update status to "In Progress"
6. View analytics

## Troubleshooting

### Port Already in Use
```bash
# Change PORT in backend/.env to 5001
PORT=5001
```

### MongoDB Connection Failed
```bash
# Use MongoDB Atlas instead
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hostel-complaints
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

- Read [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed setup
- Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API details
- See [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
- Review [FEATURES.md](FEATURES.md) for complete feature list

## Support

For issues, check:
1. Backend logs in terminal
2. Frontend console in browser
3. MongoDB connection
4. Environment variables

---

**You're all set! Start building amazing features! 🚀**
