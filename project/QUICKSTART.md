# HostelEase - Quick Start Guide

## Prerequisites Setup (One-time only)

### 1. MongoDB Setup
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and project
3. Create a cluster
4. Get your connection string: `mongodb+srv://username:password@cluster.mongodb.net/hostelease`

### 2. Cloudinary Setup
1. Go to [Cloudinary](https://cloudinary.com)
2. Sign up for free account
3. Get from Dashboard:
   - Cloud Name
   - API Key
   - API Secret

### 3. JWT Secret
Generate a random JWT secret:
```bash
openssl rand -base64 32
```

## Environment Setup

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_generated_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=5000
```

## Installation

### Install all dependencies:
```bash
npm run install-all
```

Or manually:
```bash
# Server dependencies
cd server
npm install
cd ..

# Client dependencies
cd client
npm install
cd ..
```

## Running the Application

### Terminal 1 - Start Backend Server:
```bash
npm run dev:server
```
Server runs on: http://localhost:5000

### Terminal 2 - Start Frontend (in new terminal):
```bash
npm run dev:client
```
Client runs on: http://localhost:5173

## Test the App

### 1. Register as Student
- Go to http://localhost:5173/register
- Fill the form with:
  - Name: Test Student
  - Email: student@test.com
  - Room: A-101
  - Password: password123
  - Role: student (default)

### 2. Raise a Complaint
- Click "Raise Complaint"
- Fill the form:
  - Category: Water
  - Room: A-101
  - Description: Test complaint description
  - Upload a photo (optional)
- Submit

### 3. View Your Complaints
- Click "My Complaints"
- See your submitted complaint

### 4. Login as Admin
- Logout first
- Register new user with role "admin"
- Login
- Go to "Admin Dashboard"
- View all complaints
- Update status: Pending → In Progress → Resolved
- Assign workers

## API Endpoints

### Auth
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login user

### Complaints
- POST `/api/complaints` - Create complaint
- GET `/api/complaints` - Get all (admin)
- GET `/api/complaints/user` - Get user's complaints
- PUT `/api/complaints/:id` - Update status (admin)
- DELETE `/api/complaints/:id` - Delete (admin)

## File Structure

```
project/
├── client/              # React Frontend
│   └── src/
│       ├── pages/      # Page components
│       ├── components/ # Reusable components
│       ├── context/    # Auth context
│       └── App.jsx
├── server/              # Node.js Backend
│   ├── controllers/    # Route handlers
│   ├── models/        # MongoDB schemas
│   ├── routes/        # API routes
│   ├── middleware/    # Auth middleware
│   └── server.js
└── README.md
```

## Troubleshooting

### MongoDB connection fails
- Check MongoDB URI in .env
- Verify IP whitelist in MongoDB Atlas
- Ensure network connection is active

### Image upload fails
- Verify Cloudinary credentials
- Check API key and secret are correct
- Ensure Cloudinary account is active

### Port conflicts
- Change PORT in .env if 5000 is taken
- Frontend port can be changed in vite.config.js

### CORS errors
- Ensure backend is running
- Check proxy in vite.config.js points to correct port

## Next Steps

1. Customize the UI with your branding
2. Add email notifications for complaint updates
3. Deploy to production (Heroku, Vercel, etc.)
4. Add analytics dashboard
5. Implement worker assignment system

## Support

For issues or questions, check the main README.md for more details.
