# HostelEase - Hostel Complaint Management System

A complete MERN stack application for managing hostel complaints. Students can raise complaints with image uploads, admins can track and update complaint status, and workers can be assigned to resolve issues.

## Features

- **Student Portal**: Raise complaints with images, track complaint status
- **Admin Dashboard**: View all complaints, update status, assign workers
- **Image Upload**: Upload complaint images to Cloudinary
- **Real-time Status Tracking**: Pending → In Progress → Resolved
- **Role-based Access**: Student, Admin, Worker roles with JWT authentication
- **Responsive Design**: Built with Tailwind CSS

## Tech Stack

- **Frontend**: React 18 + Vite + Tailwind CSS + Axios
- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Image Upload**: Multer + Cloudinary

## Project Structure

```
project/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── context/       # Auth context
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── server/                # Node.js Backend
│   ├── controllers/       # Route controllers
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── middleware/       # Auth middleware
│   ├── config/           # Configuration
│   ├── server.js
│   └── package.json
│
├── .env                  # Environment variables
├── .env.example          # Example environment variables
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16+)
- MongoDB Atlas account
- Cloudinary account

### 1. Install Dependencies

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies (in new terminal)
cd client
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory with:

```env
# MongoDB
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/hostelease

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Server Port
PORT=5000
```

**Getting these credentials:**

- **MongoDB**: Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Cloudinary**: Sign up at [Cloudinary](https://cloudinary.com)
- **JWT_SECRET**: Use any random string (e.g., use `openssl rand -base64 32`)

### 3. Run the Application

**Start the backend server:**

```bash
cd server
npm run dev
```

Server will run on `http://localhost:5000`

**In a new terminal, start the frontend:**

```bash
cd client
npm run dev
```

Client will run on `http://localhost:5173`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Complaints

- `POST /api/complaints` - Create complaint (requires auth)
- `GET /api/complaints` - Get all complaints (admin only)
- `GET /api/complaints/user` - Get user's complaints (requires auth)
- `PUT /api/complaints/:id` - Update complaint status (admin only)
- `DELETE /api/complaints/:id` - Delete complaint (admin only)

## Database Models

### User
- name
- email
- password (hashed)
- role (student/admin/worker)
- roomNo
- createdAt

### Complaint
- studentId (reference to User)
- category (Water/Electricity/Food/Other)
- description
- roomNo
- imageUrl (from Cloudinary)
- status (Pending/In Progress/Resolved)
- assignedTo (reference to User - optional)
- createdAt
- updatedAt

## Usage

### For Students

1. Register/Login
2. Go to "Raise Complaint"
3. Fill complaint form with details and optional image
4. View complaint status in "My Complaints"

### For Admins

1. Login with admin role
2. Access "Admin Dashboard"
3. View all complaints with filters
4. Update complaint status
5. Assign workers to complaints

## Key Features

- **JWT Authentication**: Secure token-based authentication
- **File Upload**: Images uploaded directly to Cloudinary
- **Role-based Access**: Different routes for students and admins
- **Status Tracking**: Three-stage complaint resolution workflow
- **Real-time Updates**: Complaint status updates immediately
- **Responsive UI**: Works on desktop and mobile

## Security

- Passwords are hashed using bcryptjs
- JWT tokens expire in 30 days
- Protected routes with role-based authorization
- Cloudinary handles secure image storage

## Development Notes

- The frontend runs on port 5173 (Vite default)
- The backend runs on port 5000
- Proxy is configured in `vite.config.js` for API calls
- All images are uploaded to `hostelease-complaints` folder in Cloudinary

## Troubleshooting

**Connection to MongoDB fails**
- Verify MongoDB URI in .env
- Check MongoDB Atlas IP whitelist includes your IP

**Image upload fails**
- Verify Cloudinary credentials in .env
- Check Cloudinary account has upload permissions

**CORS errors**
- Ensure backend is running on port 5000
- Check vite.config.js proxy configuration

## Future Enhancements

- Email notifications for complaint updates
- Analytics dashboard with complaint statistics
- Worker performance metrics
- Complaint resolution SLA tracking
- Mobile app

## License

MIT
