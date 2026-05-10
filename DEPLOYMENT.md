# Deployment Guide - Smart Hostel Complaint Management System

This guide will help you deploy the application to production.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- Cloudinary account (optional, for image uploads)
- Vercel account (for frontend)
- Render account (for backend)

## Backend Deployment (Render)

### Step 1: Prepare Backend

1. Ensure your backend code is pushed to GitHub
2. Make sure `.gitignore` includes `node_modules/` and `.env`

### Step 2: Create MongoDB Atlas Database

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Create a database user with password
4. Whitelist all IP addresses (0.0.0.0/0) for development
5. Get your connection string:
   ```
   mongodb+srv://<username>:<password>@cluster.mongodb.net/hostel-complaints?retryWrites=true&w=majority
   ```

### Step 3: Setup Cloudinary (Optional)

1. Go to [Cloudinary](https://cloudinary.com/)
2. Sign up for free account
3. Get your credentials from Dashboard:
   - Cloud Name
   - API Key
   - API Secret

### Step 4: Deploy to Render

1. Go to [Render](https://render.com/)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: hostel-complaint-backend
   - **Environment**: Node
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Branch**: main

5. Add Environment Variables:
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_jwt_key_min_32_characters
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   NODE_ENV=production
   FRONTEND_URL=https://your-frontend-url.vercel.app
   ```

6. Click "Create Web Service"
7. Wait for deployment to complete
8. Note your backend URL: `https://your-app.onrender.com`

## Frontend Deployment (Vercel)

### Step 1: Prepare Frontend

1. Update `frontend/.env`:
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com/api
   ```

2. Install Tailwind CSS:
   ```bash
   cd frontend
   npm install -D tailwindcss postcss autoprefixer
   ```

3. Create `postcss.config.js`:
   ```javascript
   module.exports = {
     plugins: {
       tailwindcss: {},
       autoprefixer: {},
     },
   }
   ```

### Step 2: Deploy to Vercel

1. Go to [Vercel](https://vercel.com/)
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Create React App
   - **Root Directory**: frontend
   - **Build Command**: `npm run build`
   - **Output Directory**: build

5. Add Environment Variables:
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com/api
   ```

6. Click "Deploy"
7. Wait for deployment to complete
8. Your app will be live at: `https://your-app.vercel.app`

### Step 3: Update Backend CORS

Go back to Render and update the `FRONTEND_URL` environment variable with your Vercel URL.

## Post-Deployment

### Create Admin Account

1. Use the registration page to create an admin account
2. Or use MongoDB Compass/Atlas to manually set role to 'admin'

### Test the Application

1. Visit your frontend URL
2. Register as a student
3. Submit a test complaint
4. Login as admin
5. Verify all features work

## Monitoring

### Backend (Render)
- View logs in Render dashboard
- Monitor performance and errors
- Set up alerts for downtime

### Frontend (Vercel)
- View deployment logs
- Monitor analytics
- Check for build errors

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure `FRONTEND_URL` is set correctly in backend
   - Check CORS configuration in `server.js`

2. **Database Connection Failed**
   - Verify MongoDB connection string
   - Check IP whitelist in MongoDB Atlas
   - Ensure database user has correct permissions

3. **Image Upload Not Working**
   - Verify Cloudinary credentials
   - Check file size limits
   - Ensure multer is configured correctly

4. **Authentication Issues**
   - Verify JWT_SECRET is set
   - Check token expiration
   - Clear browser localStorage

### Performance Optimization

1. **Backend**
   - Enable MongoDB indexes
   - Implement caching with Redis
   - Use compression middleware

2. **Frontend**
   - Enable code splitting
   - Optimize images
   - Use lazy loading

## Scaling

### Database
- Upgrade MongoDB Atlas tier for more storage
- Enable sharding for large datasets
- Set up read replicas

### Backend
- Upgrade Render plan for more resources
- Implement load balancing
- Use CDN for static assets

### Frontend
- Vercel automatically scales
- Use edge functions for better performance
- Implement service workers for offline support

## Security Checklist

- [ ] Environment variables are secure
- [ ] JWT secret is strong (32+ characters)
- [ ] MongoDB IP whitelist is configured
- [ ] HTTPS is enabled
- [ ] CORS is properly configured
- [ ] Input validation is implemented
- [ ] Rate limiting is enabled
- [ ] File upload size limits are set
- [ ] SQL injection prevention (using Mongoose)
- [ ] XSS prevention (React handles this)

## Backup Strategy

1. **Database Backups**
   - MongoDB Atlas provides automatic backups
   - Set up daily snapshots
   - Test restore procedures

2. **Code Backups**
   - Keep code in GitHub
   - Tag releases
   - Maintain changelog

## Support

For issues or questions:
- Check logs in Render/Vercel dashboards
- Review MongoDB Atlas metrics
- Check browser console for frontend errors
- Review API responses in Network tab

## Cost Estimation

### Free Tier (Development)
- MongoDB Atlas: Free (512MB)
- Render: Free (with limitations)
- Vercel: Free (hobby plan)
- Cloudinary: Free (25 credits/month)

### Production (Estimated)
- MongoDB Atlas: $9-57/month
- Render: $7-25/month
- Vercel: $20/month (Pro)
- Cloudinary: $0-99/month

Total: ~$36-201/month depending on usage
