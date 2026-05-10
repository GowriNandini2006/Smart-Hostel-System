# System Architecture - Smart Hostel Complaint Management System

## Overview

The Smart Hostel Complaint Management System follows a modern three-tier architecture with clear separation of concerns.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Browser    │  │    Mobile    │  │   Tablet     │          │
│  │  (Chrome,    │  │   (Future)   │  │   (Future)   │          │
│  │  Firefox)    │  │              │  │              │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│         │                  │                  │                  │
│         └──────────────────┴──────────────────┘                  │
│                            │                                     │
│                     HTTPS/REST API                               │
└────────────────────────────┼────────────────────────────────────┘
                             │
┌────────────────────────────┼────────────────────────────────────┐
│                    PRESENTATION LAYER                            │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                    React Frontend                          │  │
│  │                                                             │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │  │
│  │  │   Pages     │  │ Components  │  │   Context   │       │  │
│  │  │             │  │             │  │             │       │  │
│  │  │ - Home      │  │ - Navbar    │  │ - Auth      │       │  │
│  │  │ - Login     │  │ - Sidebar   │  │             │       │  │
│  │  │ - Dashboard │  │ - Cards     │  │             │       │  │
│  │  │ - Forms     │  │ - Tables    │  │             │       │  │
│  │  │ - Analytics │  │ - Charts    │  │             │       │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘       │  │
│  │                                                             │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │              Axios HTTP Client                       │  │  │
│  │  │  - Request Interceptors (Add JWT Token)             │  │  │
│  │  │  - Response Interceptors (Handle Errors)            │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────┘  │
│                            │                                     │
│                     REST API Calls                               │
└────────────────────────────┼────────────────────────────────────┘
                             │
┌────────────────────────────┼────────────────────────────────────┐
│                     APPLICATION LAYER                            │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                  Express.js Backend                        │  │
│  │                                                             │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │                   Middleware                         │  │  │
│  │  │  - CORS                                              │  │  │
│  │  │  - Body Parser                                       │  │  │
│  │  │  - JWT Authentication                                │  │  │
│  │  │  - Error Handler                                     │  │  │
│  │  │  - Multer (File Upload)                              │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  │                                                             │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │  │
│  │  │  Auth    │  │Complaint │  │Analytics │  │  Upload  │  │  │
│  │  │  Routes  │  │  Routes  │  │  Routes  │  │  Routes  │  │  │
│  │  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘  │  │
│  │       │             │             │             │         │  │
│  │  ┌────▼─────┐  ┌────▼─────┐  ┌────▼─────┐  ┌────▼─────┐  │  │
│  │  │  Auth    │  │Complaint │  │Analytics │  │  Upload  │  │  │
│  │  │Controller│  │Controller│  │Controller│  │Controller│  │  │
│  │  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘  │  │
│  │       │             │             │             │         │  │
│  │       └─────────────┴─────────────┴─────────────┘         │  │
│  │                            │                               │  │
│  │  ┌─────────────────────────▼─────────────────────────┐    │  │
│  │  │              Business Logic Layer                  │    │  │
│  │  │  - Input Validation                                │    │  │
│  │  │  - Authorization Checks                            │    │  │
│  │  │  - Data Processing                                 │    │  │
│  │  │  - Password Hashing (bcrypt)                       │    │  │
│  │  │  - Token Generation (JWT)                          │    │  │
│  │  └────────────────────────────────────────────────────┘    │  │
│  └───────────────────────────────────────────────────────────┘  │
│                            │                                     │
└────────────────────────────┼────────────────────────────────────┘
                             │
┌────────────────────────────┼────────────────────────────────────┐
│                       DATA LAYER                                 │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                   Mongoose ODM                             │  │
│  │                                                             │  │
│  │  ┌─────────────┐  ┌─────────────┐                         │  │
│  │  │    User     │  │  Complaint  │                         │  │
│  │  │    Model    │  │    Model    │                         │  │
│  │  │             │  │             │                         │  │
│  │  │ - name      │  │ - userId    │                         │  │
│  │  │ - email     │  │ - category  │                         │  │
│  │  │ - password  │  │ - status    │                         │  │
│  │  │ - role      │  │ - image     │                         │  │
│  │  └─────────────┘  └─────────────┘                         │  │
│  └───────────────────────────────────────────────────────────┘  │
│                            │                                     │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                   MongoDB Database                         │  │
│  │                                                             │  │
│  │  ┌─────────────┐  ┌─────────────┐                         │  │
│  │  │    users    │  │ complaints  │                         │  │
│  │  │ Collection  │  │ Collection  │                         │  │
│  │  └─────────────┘  └─────────────┘                         │  │
│  │                                                             │  │
│  │  Features:                                                  │  │
│  │  - Indexing for fast queries                               │  │
│  │  - Aggregation pipelines for analytics                     │  │
│  │  - Automatic timestamps                                    │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES                             │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │  Cloudinary  │  │ MongoDB      │  │   Future:    │          │
│  │  (Images)    │  │   Atlas      │  │  - Email     │          │
│  │              │  │  (Database)  │  │  - SMS       │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└─────────────────────────────────────────────────────────────────┘
```

## Component Details

### 1. Client Layer

**Technologies:**
- Modern web browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for mobile and tablet

**Responsibilities:**
- User interface rendering
- User input handling
- Client-side validation
- Local state management

### 2. Presentation Layer (Frontend)

**Technologies:**
- React 18
- React Router v6
- Tailwind CSS
- Chart.js
- Axios

**Structure:**
```
frontend/
├── components/     # Reusable UI components
├── pages/          # Page components
├── context/        # Global state management
├── utils/          # Helper functions
└── App.js          # Main application component
```

**Key Features:**
- Component-based architecture
- Context API for state management
- Protected routes with authentication
- Responsive design
- Real-time updates

### 3. Application Layer (Backend)

**Technologies:**
- Node.js
- Express.js
- JWT for authentication
- Bcrypt for password hashing
- Multer for file uploads

**Structure:**
```
backend/
├── config/         # Configuration files
├── controllers/    # Business logic
├── middleware/     # Custom middleware
├── models/         # Data models
├── routes/         # API routes
├── utils/          # Helper functions
└── server.js       # Entry point
```

**API Endpoints:**
```
/api/auth/*         - Authentication
/api/complaints/*   - Complaint management
/api/analytics/*    - Statistics and reports
/api/upload/*       - File uploads
```

### 4. Data Layer

**Technologies:**
- MongoDB (NoSQL database)
- Mongoose ODM

**Collections:**
- `users` - User accounts
- `complaints` - Complaint records

**Features:**
- Schema validation
- Indexes for performance
- Aggregation pipelines
- Automatic timestamps

## Data Flow

### 1. User Registration Flow
```
User → Frontend Form → Validation → API Request → Backend Controller
→ Hash Password → Save to DB → Generate JWT → Return Token → Store in LocalStorage
```

### 2. Complaint Submission Flow
```
Student → Fill Form → Upload Image (Optional) → Cloudinary → Get URL
→ API Request → Backend → Validate → Save to DB → Return Success
→ Update UI → Show Notification
```

### 3. Admin Update Flow
```
Admin → View Complaint → Update Status → API Request → Backend
→ Validate Role → Update DB → Return Success → Refresh Data → Show Notification
```

### 4. Analytics Flow
```
Admin → Request Analytics → Backend → MongoDB Aggregation
→ Calculate Stats → Format Data → Return JSON → Frontend
→ Render Charts → Display Statistics
```

## Security Architecture

### Authentication Flow
```
1. User Login → Credentials
2. Backend validates → Hash comparison
3. Generate JWT token → Sign with secret
4. Return token → Store in localStorage
5. Subsequent requests → Include token in header
6. Backend verifies → Decode and validate
7. Grant access → Return data
```

### Authorization Layers
```
1. Route Level - Protect middleware
2. Role Level - Authorize middleware
3. Resource Level - Ownership check
```

### Security Measures
- Password hashing with bcrypt (10 rounds)
- JWT tokens with expiration
- CORS configuration
- Input validation
- SQL injection prevention (Mongoose)
- XSS prevention (React)
- File upload restrictions

## Scalability Considerations

### Horizontal Scaling
- Stateless backend (JWT tokens)
- Load balancer ready
- Database replication support

### Vertical Scaling
- Efficient queries with indexes
- Pagination for large datasets
- Caching strategies (future)

### Performance Optimization
- Database indexing
- Query optimization
- Image compression
- Code splitting (React)
- Lazy loading

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Internet                             │
└────────────┬────────────────────────────┬───────────────────┘
             │                            │
    ┌────────▼────────┐          ┌────────▼────────┐
    │     Vercel      │          │     Render      │
    │   (Frontend)    │          │   (Backend)     │
    │                 │          │                 │
    │  - React App    │◄────────►│  - Express API  │
    │  - Static Files │   CORS   │  - Node.js      │
    │  - CDN          │          │  - REST API     │
    └─────────────────┘          └────────┬────────┘
                                          │
                                 ┌────────▼────────┐
                                 │  MongoDB Atlas  │
                                 │   (Database)    │
                                 │                 │
                                 │  - Users        │
                                 │  - Complaints   │
                                 └─────────────────┘
```

## Technology Stack Summary

### Frontend
| Technology | Purpose |
|------------|---------|
| React | UI Framework |
| React Router | Navigation |
| Tailwind CSS | Styling |
| Axios | HTTP Client |
| Chart.js | Data Visualization |
| React Toastify | Notifications |
| React Icons | Icons |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime |
| Express.js | Web Framework |
| Mongoose | MongoDB ODM |
| JWT | Authentication |
| Bcrypt | Password Hashing |
| Multer | File Upload |
| Cloudinary | Image Storage |
| CORS | Cross-Origin |

### Database
| Technology | Purpose |
|------------|---------|
| MongoDB | NoSQL Database |
| MongoDB Atlas | Cloud Hosting |

### DevOps
| Technology | Purpose |
|------------|---------|
| Git | Version Control |
| GitHub | Code Repository |
| Vercel | Frontend Hosting |
| Render | Backend Hosting |

## Future Enhancements

### Phase 2
- Real-time notifications (Socket.io)
- Email notifications
- SMS alerts
- Mobile app (React Native)

### Phase 3
- Advanced analytics
- Machine learning for complaint categorization
- Chatbot support
- Multi-language support

### Phase 4
- Microservices architecture
- Redis caching
- Message queue (RabbitMQ)
- GraphQL API

## Monitoring & Logging

### Application Monitoring
- Error tracking
- Performance metrics
- User analytics

### Infrastructure Monitoring
- Server health
- Database performance
- API response times

### Logging Strategy
- Application logs
- Error logs
- Access logs
- Audit logs

---

This architecture provides a solid foundation for a scalable, maintainable, and secure complaint management system suitable for Smart India Hackathon presentation.
