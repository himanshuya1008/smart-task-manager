# 🚀 Quick Start Guide

## Running the Project Locally

### Step 1: Start MongoDB Atlas
- Create an account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Get your connection string
- Update `.env` file in `server/` folder with your MongoDB URI

### Step 2: Start the Backend Server

Open a terminal and run:
```bash
cd server
npm start
```

You should see: `🚀 Server running on http://localhost:5000`

### Step 3: Start the Frontend (in a new terminal)

```bash
cd client
npm run dev
```

You should see: `➜  Local:   http://localhost:5000`

### Step 4: Open Browser

Go to `http://localhost:3000` and enjoy! 🎉

## Testing the App

1. **Sign Up** - Create a new account
2. **Create Tasks** - Add tasks with titles, descriptions, and due dates
3. **Manage Tasks** - Mark complete, edit, or delete tasks
4. **View Analytics** - See your task statistics on the dashboard

## Environment Setup

### Backend (.env file)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

### Frontend
No environment file needed for local development!

## Useful Commands

### Backend
```bash
npm start          # Start server
npm run dev        # Start with nodemon (auto-reload)
```

### Frontend
```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
```

## Troubleshooting

### Port Already in Use?
```bash
# Change PORT in server/.env or client/vite.config.js
```

### MongoDB Connection Error?
- Check your connection string in `.env`
- Ensure IP whitelist includes your machine
- Verify database exists in MongoDB Atlas

### CORS Error?
- Backend CORS is configured for `http://localhost:3000`
- Check that backend is running on port 5000

## Next Steps

- Deploy to Vercel (frontend) and Render (backend)
- Add more features (categories, tags, recurring tasks)
- Implement dark mode
- Add push notifications

Happy task managing! 📋✨
