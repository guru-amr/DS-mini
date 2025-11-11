# Deploy to Render - Step by Step

## Step 1: Upload to GitHub First
1. Create GitHub repository: `doctor-appointment-system`
2. Upload all your project files
3. Make repository public

## Step 2: Deploy on Render
1. Go to https://render.com
2. Sign up/Login (can use GitHub account)
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Select `doctor-appointment-system` repo

## Step 3: Configure Deployment
- **Name**: `doctor-appointment-system`
- **Environment**: `Python 3`
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: `python app.py`
- **Plan**: Free (sufficient for demo)

## Step 4: Deploy
1. Click "Create Web Service"
2. Wait 2-3 minutes for deployment
3. Your app will be live at: `https://doctor-appointment-system-XXXX.onrender.com`

## Features on Render:
✅ Full Python backend functionality
✅ Priority queue with heapq
✅ Real-time appointment management
✅ Automatic HTTPS
✅ Free hosting

Your live app URL will be provided after deployment completes!