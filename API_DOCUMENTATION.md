# API Documentation - Smart Hostel Complaint Management System

Base URL: `http://localhost:5000/api` (Development)
Production: `https://your-backend-url.onrender.com/api`

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message"
}
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Register a new user (student or admin).

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student",
  "roomNumber": "101",
  "hostelName": "Hostel A"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "roomNumber": "101",
    "hostelName": "Hostel A",
    "token": "jwt_token"
  }
}
```

### Login
**POST** `/auth/login`

Login with email and password.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "token": "jwt_token"
  }
}
```

### Get Current User
**GET** `/auth/me`

Get currently logged in user details.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

---

## Complaint Endpoints

### Create Complaint
**POST** `/complaints`

Create a new complaint (Student only).

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "studentName": "John Doe",
  "roomNumber": "101",
  "hostelName": "Hostel A",
  "category": "Electricity",
  "description": "Power outage in room for 2 hours",
  "image": "https://cloudinary.com/image.jpg"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "complaint_id",
    "userId": "user_id",
    "studentName": "John Doe",
    "roomNumber": "101",
    "hostelName": "Hostel A",
    "category": "Electricity",
    "description": "Power outage in room for 2 hours",
    "image": "https://cloudinary.com/image.jpg",
    "status": "Pending",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Get All Complaints
**GET** `/complaints`

Get complaints (all for admin, own for students).

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `status` (optional): Filter by status (Pending, In Progress, Resolved)
- `category` (optional): Filter by category
- `search` (optional): Search by student name or room number

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "_id": "complaint_id",
      "studentName": "John Doe",
      "roomNumber": "101",
      "category": "Electricity",
      "status": "Pending",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### Get Single Complaint
**GET** `/complaints/:id`

Get details of a specific complaint.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "complaint_id",
    "userId": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "studentName": "John Doe",
    "roomNumber": "101",
    "hostelName": "Hostel A",
    "category": "Electricity",
    "description": "Power outage in room for 2 hours",
    "image": "https://cloudinary.com/image.jpg",
    "status": "Pending",
    "adminNotes": "",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Update Complaint
**PUT** `/complaints/:id`

Update complaint status and notes (Admin only).

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "status": "In Progress",
  "adminNotes": "Working on it"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "complaint_id",
    "status": "In Progress",
    "adminNotes": "Working on it",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Delete Complaint
**DELETE** `/complaints/:id`

Delete a complaint (Admin only).

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "message": "Complaint deleted successfully"
}
```

---

## Analytics Endpoints

### Get Statistics
**GET** `/analytics/stats`

Get comprehensive complaint statistics (Admin only).

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalComplaints": 100,
    "statusStats": [
      { "_id": "Pending", "count": 30 },
      { "_id": "In Progress", "count": 20 },
      { "_id": "Resolved", "count": 50 }
    ],
    "categoryStats": [
      { "_id": "Electricity", "count": 25 },
      { "_id": "Water", "count": 20 }
    ],
    "monthlyTrends": [
      { "_id": { "year": 2024, "month": 1 }, "count": 15 }
    ],
    "avgResolutionTime": "2.5",
    "recentComplaints": []
  }
}
```

### Get Hostel Statistics
**GET** `/analytics/hostel-stats`

Get hostel-wise complaint statistics (Admin only).

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "Hostel A",
      "total": 50,
      "pending": 15,
      "inProgress": 10,
      "resolved": 25
    }
  ]
}
```

---

## Upload Endpoints

### Upload Image
**POST** `/upload`

Upload an image to Cloudinary.

**Headers:** 
- `Authorization: Bearer <token>`
- `Content-Type: multipart/form-data`

**Request Body:**
- `image`: Image file (max 5MB)

**Response:**
```json
{
  "success": true,
  "data": {
    "url": "https://cloudinary.com/image.jpg",
    "publicId": "hostel-complaints/image_id"
  }
}
```

---

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

---

## Error Codes

### Authentication Errors
- `Invalid credentials` - Wrong email or password
- `Not authorized to access this route` - Missing or invalid token
- `User not found` - User doesn't exist

### Validation Errors
- `Please provide email and password` - Missing required fields
- `User already exists` - Email already registered
- `Password must be at least 6 characters` - Password too short

### Resource Errors
- `Complaint not found` - Complaint doesn't exist
- `Not authorized to access this complaint` - User can't access this complaint

---

## Rate Limiting

Currently no rate limiting is implemented. For production, consider:
- 100 requests per 15 minutes per IP
- 1000 requests per day per user

---

## Testing with Postman

1. Import the API endpoints into Postman
2. Create an environment with:
   - `base_url`: http://localhost:5000/api
   - `token`: (will be set after login)

3. Test flow:
   - Register a user
   - Login and save token
   - Create a complaint
   - Get complaints
   - Update complaint (as admin)

---

## WebSocket Events (Future Enhancement)

For real-time updates, Socket.io can be integrated:

### Events
- `complaint:created` - New complaint created
- `complaint:updated` - Complaint status updated
- `complaint:deleted` - Complaint deleted

### Usage
```javascript
socket.on('complaint:updated', (data) => {
  console.log('Complaint updated:', data);
});
```
