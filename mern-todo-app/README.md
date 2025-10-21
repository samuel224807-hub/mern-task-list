# MERN Stack Todo Application

A full-stack Todo application built with MongoDB, Express.js, React, and Node.js.

## Features

- ✅ Add new todos
- ✅ Mark todos as completed/incomplete
- ✅ Delete todos
- ✅ Real-time updates
- ✅ Responsive design
- ✅ Modern UI with CSS animations

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 14 or higher)
- **MongoDB Atlas account** (recommended) or local MongoDB installation
- **npm** (comes with Node.js)

## Database Setup Options

### Option 1: MongoDB Atlas (Recommended - Free Tier Available)
1. Follow the detailed guide in `MONGODB_ATLAS_SETUP.md`
2. Create a free MongoDB Atlas cluster
3. Get your connection string
4. Update `backend/.env` with your Atlas URI

### Option 2: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use the default URI: `mongodb://localhost:27017/mern-todo-app`

## Installation & Setup

### 1. Clone and Navigate
```bash
cd mern-todo-app
```

### 2. Backend Setup
```bash
# Install backend dependencies
npm install

# Make sure MongoDB is running on your system
# If using MongoDB Atlas, update the MONGODB_URI in backend/.env
```

### 3. Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install frontend dependencies
npm install
```

## Running the Application

### Method 1: Run Both Servers Separately

**Terminal 1 - Backend Server:**
```bash
# From the root directory (mern-todo-app)
npm start
# This will start the backend server on http://localhost:5000
```

**Terminal 2 - Frontend Server:**
```bash
# From the frontend directory
cd frontend
npm start
# This will start the React app on http://localhost:3000
```

### Method 2: Quick Start Script

You can also create a script to run both servers simultaneously. For now, use the separate terminal method above.

## API Endpoints

The backend provides the following REST API endpoints:

- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo (toggle completion)
- `DELETE /api/todos/:id` - Delete a todo

## Project Structure

```
mern-todo-app/
├── backend/
│   ├── models/
│   │   └── Todo.js          # MongoDB Todo schema
│   ├── routes/
│   │   └── todoRoutes.js    # API routes
│   ├── server.js            # Express server setup
│   └── .env                 # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddTodo.js   # Add todo form component
│   │   │   ├── TodoItem.js  # Individual todo item component
│   │   │   └── TodoList.js  # Todo list container component
│   │   ├── App.js           # Main React component
│   │   └── App.css          # Application styles
│   └── package.json
└── package.json             # Backend dependencies
```

## Environment Variables

Create a `.env` file in the `backend` directory with:

```env
MONGODB_URI=mongodb://localhost:27017/mern-todo-app
PORT=5000
```

## Troubleshooting

### Common Issues:

1. **Backend not connecting to MongoDB:**
   - Make sure MongoDB is running on your system
   - Check the MONGODB_URI in backend/.env

2. **Frontend can't connect to backend:**
   - Ensure backend server is running on port 5000
   - Check for CORS issues (already configured)

3. **Port already in use:**
   - Backend: Change PORT in backend/.env
   - Frontend: It will automatically suggest a different port

## Technologies Used

### Backend:
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend:
- **React** - Frontend framework
- **Axios** - HTTP client for API calls
- **CSS3** - Styling with modern features

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is open source and available under the MIT License.