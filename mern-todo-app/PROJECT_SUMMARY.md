# Task List - MERN Todo Application

## 🏗️ Project Overview

**Project Name:** Task List (MERN Todo App)

**Purpose:** A full-stack web application for managing daily tasks and todos efficiently. Users can create, view, update, and delete tasks with a clean and intuitive interface.

**Target Users:** Individuals looking for a simple, effective task management solution for personal productivity.

**Main Goal:** Provide a seamless task management experience with real-time data persistence and responsive design.

---

## 🎨 Frontend

### Tech Stack
- **Framework:** React 19.2.0
- **Build Tool:** Create React App (react-scripts 5.0.1)
- **HTTP Client:** Axios 1.12.2
- **Styling:** CSS3 with custom stylesheets
- **Testing:** React Testing Library, Jest DOM

### Architecture Overview
```
frontend/src/
├── components/
│   ├── AddTodo.js       # Form component for creating new todos
│   ├── TodoList.js      # Container for displaying todos
│   ├── TodoItem.js      # Individual todo item component
│   └── *.css           # Component-specific stylesheets
├── App.js              # Main application component
├── index.js            # React DOM entry point
└── App.css             # Global application styles
```

**Component Design:** Functional components with React Hooks for state management
**State Management:** React useState and useEffect hooks (no external state management library)

### Key Features / Modules
- **Add Todo Form:** Input field with submit functionality for creating new tasks
- **Todo List Display:** Dynamic rendering of todos with conditional empty state
- **Todo Item Management:** Individual todo items with toggle and delete capabilities
- **Statistics Display:** Real-time counts of total, completed, and remaining tasks
- **Error Handling:** User-friendly error messages with retry functionality

### Routing
**Type:** Single Page Application (SPA)
- No client-side routing implemented
- All functionality contained within main App component

### API Integration
- **Base URL:** `http://localhost:5000/api/todos`
- **HTTP Client:** Axios for RESTful API calls
- **Error Handling:** Try-catch blocks with user-friendly error messages
- **State Updates:** Optimistic UI updates with server synchronization

### Styling & UI
- **Framework:** Custom CSS3 stylesheets
- **Color Scheme:** Red, black, and white theme
- **Design Features:**
  - Gradient header backgrounds
  - Hover animations and transitions
  - Box shadows and rounded corners
  - Responsive design principles

### Testing
- **Tools:** React Testing Library, Jest DOM
- **Coverage:** Component rendering and user interaction tests
- **Setup:** Configured with Create React App defaults

### Build & Deployment
- **Build Command:** `npm run build`
- **Development Server:** `npm start` (runs on port 3000/3001)
- **Production Build:** Optimized static files generated in `build/` directory

---

## ⚙️ Backend

### Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js 5.1.0
- **Database:** MongoDB with Mongoose ODM 8.19.2
- **Environment Management:** dotenv 17.2.3
- **CORS:** cors 2.8.5

### Architecture Overview
**Pattern:** MVC (Model-View-Controller) Architecture
```
backend/
├── models/
│   └── Todo.js         # Mongoose schema definition
├── routes/
│   └── todoRoutes.js   # RESTful API route handlers
├── server.js           # Express server configuration
└── .env               # Environment variables
```

### Database Design
**Type:** MongoDB (NoSQL Document Database)

**Todo Schema:**
```javascript
{
  _id: ObjectId,
  title: String (required),
  completed: Boolean (default: false),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

**Relationships:** Simple collection-based structure with no complex relationships

### API Endpoints

| Method | Endpoint | Purpose | Request Body | Response |
|--------|----------|---------|--------------|----------|
| GET | `/api/todos` | Fetch all todos | None | Array of todo objects |
| POST | `/api/todos` | Create new todo | `{ title: String }` | Created todo object |
| PUT | `/api/todos/:id` | Update todo | `{ title?: String, completed?: Boolean }` | Updated todo object |
| DELETE | `/api/todos/:id` | Delete todo | None | Success message |

**Example API Request/Response:**
```javascript
// POST /api/todos
Request: { "title": "Learn React" }
Response: {
  "_id": "507f1f77bcf86cd799439011",
  "title": "Learn React",
  "completed": false,
  "createdAt": "2025-10-27T10:30:00.000Z",
  "updatedAt": "2025-10-27T10:30:00.000Z"
}
```

### Authentication & Authorization
**Current Status:** No authentication implemented
**Future Consideration:** JWT-based authentication for user-specific todos

### Error Handling & Logging
- **HTTP Status Codes:** Proper 200, 201, 400, 404, 500 responses
- **Error Messages:** Structured error responses with descriptive messages
- **Validation:** Server-side validation for required fields
- **Logging:** Console-based logging for debugging

### Security Measures
- **CORS:** Enabled for cross-origin requests
- **Input Validation:** MongoDB injection prevention through Mongoose
- **Environment Variables:** Sensitive data stored in .env file

### Testing
**Current Status:** No automated testing implemented
**Recommended:** Jest/Mocha for unit testing, Supertest for API testing

### Build & Deployment
- **Start Command:** `node server.js` or `npm start`
- **Port:** 5000 (configurable via environment variable)
- **MongoDB Connection:** MongoDB Atlas cloud database

---

## 🔄 Frontend–Backend Interaction

### Connection Method
**Type:** RESTful API over HTTP
**Data Format:** JSON

### Data Flow Example
1. **User Action:** Clicks "Add Todo" button
2. **Frontend:** Calls `axios.post('/api/todos', { title })`
3. **Backend:** Validates data, saves to MongoDB
4. **Response:** Returns created todo object
5. **Frontend:** Updates local state and re-renders UI

### Common API Contract
```javascript
// Create Todo Flow
Frontend Request:
POST http://localhost:5000/api/todos
Content-Type: application/json
{ "title": "Complete project documentation" }

Backend Response:
HTTP 201 Created
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Complete project documentation",
  "completed": false,
  "createdAt": "2025-10-27T10:30:00.000Z",
  "updatedAt": "2025-10-27T10:30:00.000Z"
}
```

---

## ☁️ Infrastructure & DevOps

### Hosting Providers
**Current:** Local development environment
**Database:** MongoDB Atlas (Cloud)
**Recommended Production:** 
- Frontend: Netlify, Vercel, or AWS S3
- Backend: Heroku, Railway, or AWS EC2

### CI/CD Pipeline
**Current Status:** Manual deployment
**Recommended:** GitHub Actions or GitLab CI for automated testing and deployment

### Environment Configuration
- **Development:** Local MongoDB or MongoDB Atlas
- **Production:** Environment variables for database connections and API keys

---

## 🧩 Dependencies & Tools

### Frontend Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| react | 19.2.0 | Core React library |
| react-dom | 19.2.0 | React DOM rendering |
| axios | 1.12.2 | HTTP client for API calls |
| react-scripts | 5.0.1 | Build tools and configuration |
| @testing-library/react | 16.3.0 | Component testing utilities |

### Backend Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| express | 5.1.0 | Web application framework |
| mongoose | 8.19.2 | MongoDB object modeling |
| cors | 2.8.5 | Cross-origin resource sharing |
| dotenv | 17.2.3 | Environment variable management |

---

## 🧠 Future Improvements

### Planned Features
- [ ] User authentication and authorization
- [ ] User-specific todo lists
- [ ] Todo categories and tags
- [ ] Due dates and reminders
- [ ] Search and filter functionality
- [ ] Dark/light theme toggle

### Technical Optimizations
- [ ] Implement automated testing suite
- [ ] Add input validation and sanitization
- [ ] Optimize database queries with pagination
- [ ] Add caching layer (Redis)
- [ ] Implement real-time updates with WebSockets
- [ ] Mobile-responsive design improvements

### DevOps Enhancements
- [ ] Set up CI/CD pipeline
- [ ] Containerize with Docker
- [ ] Add monitoring and logging
- [ ] Implement automated backups

---

## 📦 Project Setup & Run Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- MongoDB Atlas account (or local MongoDB installation)

### Installation Steps

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd mern-todo-app
   ```

2. **Install backend dependencies:**
   ```bash
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Configure environment variables:**
   ```bash
   # Create backend/.env file
   echo "MONGODB_URI=your_mongodb_connection_string" > backend/.env
   echo "PORT=5000" >> backend/.env
   ```

### Running the Application

**Option 1: Using the batch script (Windows):**
```bash
./start-app.bat
```

**Option 2: Manual startup:**

1. **Start Backend Server:**
   ```bash
   node backend/server.js
   # Backend runs on http://localhost:5000
   ```

2. **Start Frontend (in new terminal):**
   ```bash
   cd frontend
   npm start
   # Frontend runs on http://localhost:3000
   ```

### Environment Variables
| Variable | Description | Required |
|----------|-------------|----------|
| MONGODB_URI | MongoDB Atlas connection string | Yes |
| PORT | Backend server port (default: 5000) | No |

---

## 📚 License & Credits

### License
**Type:** Not specified (recommend adding MIT or appropriate license)

### Credits
- **Framework:** Built with React and Express.js
- **Database:** MongoDB Atlas
- **Styling:** Custom CSS implementation
- **Development:** Created as a learning project for MERN stack development

---

*Last Updated: October 27, 2025*
*Version: 1.0.0*