# 📋 Smart Task Manager

A full-stack task management application with authentication, analytics, and a beautiful modern UI. This project demonstrates a scalable full-stack architecture with clean code, reusable components, and professional deployment-ready structure.

## ✨ Features

### 🔐 Authentication System
- User signup and login with JWT
- Secure password hashing with bcrypt
- Session management with token-based auth
- Protected routes and API endpoints

### 📋 Task Management
- Create, read, update, and delete tasks
- Mark tasks as complete
- Set task priority (Low, Medium, High)
- Add due dates to tasks
- Task descriptions and detailed information

### 📊 Advanced Analytics Dashboard
- Total tasks overview
- Completed vs pending task breakdown
- Overdue task tracking with visual alerts
- Completion rate percentage
- Priority distribution charts

### 🎨 Beautiful User Interface
- Modern, clean design with Tailwind CSS
- Fully responsive (mobile, tablet, desktop)
- Intuitive task creation and management
- Real-time task updates
- Overdue task highlighting
- Smooth transitions and animations

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing

### Deployment
- **Frontend** → Vercel
- **Backend** → Render
- **Database** → MongoDB Atlas

## 📁 Project Structure

```
DekNek/
├── server/                 # Backend application
│   ├── models/            # Database models (User, Task)
│   ├── routes/            # API routes (auth, tasks, analytics)
│   ├── middleware/        # Authentication middleware
│   ├── server.js          # Main server file
│   ├── package.json       # Backend dependencies
│   └── .env               # Environment variables
│
└── client/                # Frontend application
    ├── src/
    │   ├── components/    # React components (TaskForm, TaskList, Analytics)
    │   ├── pages/         # Page components (Login, Dashboard)
    │   ├── styles/        # CSS files
    │   ├── api.js         # API client configuration
    │   ├── App.jsx        # Main App component
    │   └── main.jsx       # React entry point
    ├── index.html         # HTML template
    ├── vite.config.js     # Vite configuration
    ├── tailwind.config.js # Tailwind CSS configuration
    └── package.json       # Frontend dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB account (MongoDB Atlas)

### Installation

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd DekNek
```

#### 2. Setup Backend

```bash
cd server

# Install dependencies
npm install

# Create .env file and configure
# Update MONGODB_URI with your MongoDB Atlas connection string
# Update JWT_SECRET with a secure key

# Start the server
npm start
# Server runs on http://localhost:5000
```

#### 3. Setup Frontend

```bash
cd client

# Install dependencies
npm install

# Start the development server
npm run dev
# Frontend runs on http://localhost:3000
```

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info

### Tasks
- `POST /api/tasks` - Create a new task
- `GET /api/tasks` - Get all user tasks
- `GET /api/tasks/:id` - Get specific task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Analytics
- `GET /api/analytics` - Get dashboard analytics

## 👤 Demo Credentials

You can test the application with these credentials:

**Email:** demo@taskmanager.com  
**Password:** DemoPassword123

Or simply create a new account!

## 🎯 Key Highlights

✅ **Clean Architecture** - Organized folder structure with separation of concerns  
✅ **Reusable Components** - Modular React components for better maintainability  
✅ **Full Authentication** - Secure JWT-based authentication system  
✅ **Database Integration** - Complete MongoDB integration with proper models  
✅ **Real-time Updates** - Analytics update dynamically as tasks change  
✅ **Responsive Design** - Works seamlessly on all devices  
✅ **Production Ready** - Proper error handling and user feedback  
✅ **Professional UI** - Modern, polished interface with intuitive navigation  

## 🌐 Deployment

### Deploy Frontend to Vercel
```bash
cd client
npm run build
# Follow Vercel's deployment guide
```

### Deploy Backend to Render
1. Create account on Render.com
2. Connect GitHub repository
3. Set environment variables
4. Deploy!

## 📈 Performance & Scalability

This project is designed as a scalable full-stack application with:
- Modular code structure for easy maintenance
- Reusable components for reduced code duplication
- Clean API design following REST principles
- Efficient database queries with proper indexing
- Error handling at all layers
- Security best practices implemented

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected API endpoints
- Input validation
- CORS configuration
- Environment variable protection

## 📝 License

This project is open source and available under the MIT License.

## 💡 Future Enhancements

- Task categories/tags
- Recurring tasks
- Task notes and attachments
- Email notifications for overdue tasks
- Task filtering and sorting
- Team collaboration features
- Dark mode toggle
- Mobile app

## 🤝 Contributing

Contributions are welcome! Feel free to submit pull requests or open issues.

## 📧 Contact

For questions or feedback, please reach out!

---

**Built with ❤️ | Full-Stack Task Management Solution**
