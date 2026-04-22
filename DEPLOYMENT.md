# 🚀 Deployment Guide - Smart Task Manager

## Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create new repository with these settings:
   - Repository name: `smart-task-manager`
   - Description: "Full-stack task management app with auth & analytics"
   - Make it **Public**
   - Don't add README (we have one)
   - Click "Create repository"

3. Copy the repository URL (e.g., `https://github.com/your-username/smart-task-manager.git`)

## Step 2: Push Code to GitHub

In your project folder, run:

```bash
cd c:\Users\himan\OneDrive\Desktop\DekNek
git remote add origin https://github.com/your-username/smart-task-manager.git
git branch -M main
git push -u origin main
```

Replace `your-username` with your actual GitHub username.

---

## Step 3: Deploy Backend to Render

### Create Render Account
1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Click "New +"
4. Select "Web Service"
5. Connect your GitHub repository

### Configure Backend Deployment
- **Name**: `smart-task-manager-api`
- **Environment**: `Node`
- **Build Command**: `cd server && npm install`
- **Start Command**: `cd server && npm start`
- **Branch**: `main`

### Add Environment Variables
In Render dashboard, add:
```
MONGODB_URI=mongodb+srv://himanshuya1008_db_user:wfmlnXuJnfoRBNLd@cluster0.fwzgxyo.mongodb.net/smart-task-manager?retryWrites=true&w=majority
JWT_SECRET=your_production_secret_key_change_me
NODE_ENV=production
```

**Backend URL** (you'll get this from Render):
```
https://smart-task-manager-api.onrender.com
```

---

## Step 4: Deploy Frontend to Vercel

### Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Select your `smart-task-manager` repository

### Configure Frontend Deployment
- **Root Directory**: `client`
- **Framework**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

### Add Environment Variables
In Vercel dashboard, add:
```
VITE_API_URL=https://smart-task-manager-api.onrender.com
```

Update `client/src/api.js` to use this:

```javascript
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});
```

**Frontend URL** (you'll get this from Vercel):
```
https://smart-task-manager.vercel.app
```

---

## Step 5: Update CORS in Backend

Update `server/server.js` to allow Vercel frontend:

```javascript
const cors = require('cors');

app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'https://smart-task-manager.vercel.app'],
  credentials: true
}));
```

---

## Deployment Checklist

✅ Git repository created  
✅ Code committed and pushed to GitHub  
✅ Backend deployed to Render  
✅ MongoDB configured in Render  
✅ Frontend deployed to Vercel  
✅ Environment variables set  
✅ CORS updated  

---

## Final Links

After deployment, your project will be live at:

🌐 **Frontend**: `https://smart-task-manager.vercel.app`  
🔗 **Backend API**: `https://smart-task-manager-api.onrender.com`  
📁 **GitHub Repo**: `https://github.com/your-username/smart-task-manager`

---

## Testing Deployment

1. Go to your Vercel URL
2. Sign up / Create account
3. Create tasks
4. Check analytics
5. All data persists in MongoDB

---

## Troubleshooting

### Frontend shows blank page?
- Check browser console for errors
- Verify `VITE_API_URL` environment variable
- Clear Vercel cache and redeploy

### Backend API errors?
- Check Render logs
- Verify MongoDB connection string
- Ensure JWT_SECRET is set

### CORS errors?
- Update CORS origin in backend
- Redeploy backend

---

## Command Reference

```bash
# Local development
cd server && npm start          # Terminal 1
cd client && npm run dev        # Terminal 2

# Build for production
cd client && npm run build      # Creates dist folder

# Git commands
git remote -v                   # Check remote URL
git status                      # Check changes
git push                        # Push to GitHub
```

---

**Your app is now ready for the world! 🚀**
