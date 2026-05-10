# Setup Guide - Smart Hostel Complaint Management System

Complete step-by-step guide to set up and run the project locally.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Configuration](#configuration)
4. [Running the Application](#running-the-application)
5. [Testing](#testing)
6. [Troubleshooting](#troubleshooting)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **MongoDB** (local installation) or **MongoDB Atlas** account
- **Git** - [Download](https://git-scm.com/)
- **Code Editor** (VS Code recommended)

### Check Installations

```bash
node --version  # Should show v14 or higher
npm --version   # Should show 6 or higher
git --version   # Should show git version
```

## Installation

### Step 1: Clone the Repository

```bash
git clone <your-repository-url>
cd smart-hostel-complaint-system
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

**Packages installed:**
- express - Web framework
- mongoose - MongoDB ODM
- bcryptjs - Password hashing
- jsonwebtoken - JWT authentication
- dotenv - Environment variables
- cors - Cross-origin resource sharing
- cloudinary - Image upload
- multer - File upload middleware
- socket.io - Real-time communication

### Step 3: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

**Packages installed:**
- react - UI library
- react-router-dom - Routing
- axios - HTTP client
- chart.js & react-chartjs-2 - Charts
- react-toastify - Notifications
- react-icons - Icons
- tailwindcss - CSS framework

## Configuration

### Backend Configuration

1. **Create `.env` file in backend directory:**

```bash
cd backend
cp .env.example .env
```

2. **Edit `.env` file:**

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/hostel-complaints
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hostel-complaints?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_min_32_chars

# Cloudinary Configuration (Optional - for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

### MongoDB Setup

#### Option 1: Local MongoDB

1. Install MongoDB Community Edition
2. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```

3. Use connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/hostel-complaints
   ```

#### Option 2: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist your IP (or use 0.0.0.0/0 for development)
5. Get connection string and add to `.env`

### Cloudinary Setup (Optional)

For image upload functionality:

1. Go to [Cloudinary](https://cloudinary.com/)
2. Sign up for free account
3. Get credentials from dashboard
4. Add to `.env` file

**Note:** If you skip Cloudinary, image upload will fail but the rest of the app will work.

### Frontend Configuration

1. **Create `.env` file in frontend directory:**

```bash
cd frontend
cp .env.example .env
```

2. **Edit `.env` file:**

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

**Expected output:**
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

### Start Frontend Development Server

Open a new terminal:

```bash
cd frontend
npm start
```

**Expected output:**
```
Compiled successfully!

You can now view hostel-complaint-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

### Access the Application

Open your browser and go to:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api/health

## Testing the Application

### Create Test Accounts

#### Student Account
1. Go to http://localhost:3000/register
2. Fill in the form:
   - Name: Test Student
   - Email: student@test.com
   - Password: password123
   - Role: Student
   - Room Number: 101
   - Hostel Name: Hostel A
3. Click "Create account"

#### Admin Account
1. Go to http://localhost:3000/register
2. Fill in the form:
   - Name: Test Admin
   - Email: admin@test.com
   - Password: password123
   - Role: Admin/Warden
3. Click "Create account"

### Test Student Features

1. Login as student (student@test.com)
2. Go to "New Complaint"
3. Fill in complaint form:
   - Category: Electricity
   - Description: Power outage in room
   - Upload image (optional)
4. Submit complaint
5. View complaint in "My Complaints"
6. Check complaint status

### Test Admin Features

1. Login as admin (admin@test.com)
2. View dashboard with statistics
3. Go to "All Complaints"
4. Filter complaints by status/category
5. Click on a complaint to view details
6. Update complaint status
7. View analytics dashboard

## Project Structure

```
smart-hostel-complaint-system/
├── backend/
│   ├── config/
│   │   ├── db.js              # Database connection
│   │   └── cloudinary.js      # Cloudinary config
│   ├── controllers/
│   │   ├── authController.js  # Auth logic
│   │   ├── complaintController.js
│   │   ├── analyticsController.js
│   │   └── uploadController.js
│   ├── middleware/
│   │   ├── auth.js            # JWT verification
│   │   └── errorHandler.js    # Error handling
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── Complaint.js       # Complaint schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── complaintRoutes.js
│   │   ├── analyticsRoutes.js
│   │   └── uploadRoutes.js
│   ├── utils/
│   │   └── generateToken.js   # JWT token generation
│   ├── .env                   # Environment variables
│   ├── .gitignore
│   ├── package.json
│   └── server.js              # Entry point
│
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Sidebar.js
│   │   │   └── PrivateRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js # Auth state management
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── ComplaintDetails.js
│   │   │   ├── student/
│   │   │   │   ├── StudentDashboard.js
│   │   │   │   ├── NewComplaint.js
│   │   │   │   └── StudentComplaints.js
│   │   │   └── admin/
│   │   │       ├── AdminDashboard.js
│   │   │       ├── AdminComplaints.js
│   │   │       └── Analytics.js
│   │   ├── utils/
│   │   │   └── api.js         # Axios instance
│   │   ├── App.js             # Main component
│   │   ├── index.js           # Entry point
│   │   └── index.css          # Global styles
│   ├── .env                   # Environment variables
│   ├── .gitignore
│   ├── package.json
│   └── tailwind.config.js     # Tailwind config
│
├── README.md
├── API_DOCUMENTATION.md
├── DEPLOYMENT.md
└── SETUP_GUIDE.md
```

## Troubleshooting

### Backend Issues

#### Port Already in Use
```bash
# Error: Port 5000 is already in use
# Solution: Change PORT in .env or kill the process
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:5000 | xargs kill -9
```

#### MongoDB Connection Failed
```bash
# Error: MongoNetworkError
# Solutions:
1. Check if MongoDB is running
2. Verify MONGODB_URI in .env
3. Check network connectivity
4. For Atlas: Whitelist your IP
```

#### Module Not Found
```bash
# Error: Cannot find module 'express'
# Solution: Reinstall dependencies
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Frontend Issues

#### React Scripts Not Found
```bash
# Error: 'react-scripts' is not recognized
# Solution: Reinstall dependencies
cd frontend
rm -rf node_modules package-lock.json
npm install
```

#### API Connection Failed
```bash
# Error: Network Error / CORS Error
# Solutions:
1. Check if backend is running
2. Verify REACT_APP_API_URL in .env
3. Check CORS configuration in backend
4. Clear browser cache
```

#### Tailwind Styles Not Working
```bash
# Solution: Ensure Tailwind is properly configured
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Common Errors

#### JWT Token Invalid
- Clear localStorage in browser
- Login again
- Check JWT_SECRET in backend .env

#### Image Upload Failed
- Verify Cloudinary credentials
- Check file size (max 5MB)
- Ensure multer is configured

#### Charts Not Displaying
- Check if chart.js is installed
- Verify data format
- Check browser console for errors

## Development Tips

### Hot Reload
- Backend: Uses nodemon for auto-restart
- Frontend: React hot reload is automatic

### Debugging
- Backend: Add `console.log()` or use VS Code debugger
- Frontend: Use React DevTools browser extension

### Database Management
- Use MongoDB Compass for GUI
- Use Postman for API testing

### Code Formatting
```bash
# Install Prettier
npm install -D prettier

# Format code
npx prettier --write "**/*.{js,jsx,json,md}"
```

## Next Steps

1. ✅ Set up development environment
2. ✅ Run the application locally
3. ✅ Test all features
4. 📝 Customize for your needs
5. 🚀 Deploy to production (see DEPLOYMENT.md)
6. 📊 Monitor and maintain

## Additional Resources

- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Manual](https://docs.mongodb.com/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [JWT.io](https://jwt.io/)

## Support

If you encounter issues:
1. Check this guide
2. Review error messages
3. Check browser console
4. Review API responses
5. Check MongoDB logs

## Contributing

To contribute to this project:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Happy Coding! 🚀**
