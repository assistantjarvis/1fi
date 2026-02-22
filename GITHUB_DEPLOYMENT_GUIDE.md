# GitHub Repository Setup Guide

## Quick Start

Follow these steps to set up the repository on GitHub and deploy your application:

---

## 1. Initialize Git Repository Locally

```bash
# Navigate to project root
cd 1Fi

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: 1Fi EMI Store Full Stack Application"
```

---

## 2. Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. **Repository name:** `1fi-emi-store` (or your preferred name)
3. **Description:** "Full-stack e-commerce app displaying smartphones with EMI plans backed by mutual funds"
4. **Visibility:** Public (for deployment to work smoothly)
5. **Initialize:** Do NOT initialize with README, .gitignore, or license (we already have these)
6. Click **Create repository**

---

## 3. Connect Local Repository to GitHub

```bash
# Add remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/1fi-emi-store.git

# Rename branch to main if needed
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## 4. Deploy Frontend to Vercel

### Option A: Using Vercel Web UI

1. Go to [Vercel](https://vercel.com)
2. **Sign up/Log in** with GitHub
3. Click **Import Project**
4. Select your GitHub repository `1fi-emi-store`
5. Configure project:
   - **Framework Preset:** Vite
   - **Root Directory:** `./` (default)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. **Environment Variables:** Skip for now (optional)
7. Click **Deploy**

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

---

## 5. Deploy Backend to Render

### Note: Backend Deployment Preparation

Before deploying, ensure:

- All code is pushed to GitHub main branch
- `.env` file is in `.gitignore` (already done)
- `render.yaml` is in the `backend/` folder (already exists)

### Deployment Steps:

1. Go to [Render](https://render.com)
2. **Sign up/Log in** with GitHub
3. Click **New +** → **Web Service**
4. **Connect Repository:** Select `1fi-emi-store`
5. Configure:
   - **Name:** `1fi-emi-api` (or custom name)
   - **Environment:** Node
   - **Region:** Choose closest to your users
   - **Branch:** `main`
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. **Environment Variables:** Set these:

   ```
   MONGODB_URI: mongodb+srv://your_user:your_password@cluster.mongodb.net/1fi_emi_store
   FRONTEND_URL: https://your-vercel-domain.vercel.app
   NODE_ENV: production
   PORT: 10000
   ```

   > Get `MONGODB_URI` from MongoDB Atlas

7. Click **Create Web Service**
8. Render will auto-deploy on every GitHub push to `main`

---

## 6. Set Up MongoDB Atlas

### Create MongoDB Cluster:

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. **Sign up/Log in**
3. **Create Organization** (if first time)
4. **Create a Project**
5. **Build a Cluster:**
   - Choose **M0 Free Tier**
   - Select region (US East recommended)
   - Click **Create Cluster**
6. **Security Quickstart:**
   - Create a database user (username/password)
   - Add IP whitelist: `0.0.0.0/0` (allows all - for demo)
   - Note the connection string

### Get Connection String:

1. In Atlas Dashboard → **Clusters** → **Connect**
2. Choose **Drivers**
3. Copy MongoDB connection string
4. Replace `<user>` and `<password>` with your credentials
5. Copy connection string into Render environment variable

Example:

```
mongodb+srv://your_username:your_password@cluster0.mongodb.net/1fi_emi_store?retryWrites=true&w=majority
```

---

## 7. Update Deployed Frontend with Backend URL

After backend deployment:

1. Go to **Vercel Dashboard**
2. Select `1fi-emi-store` project
3. **Settings** → **Environment Variables**
4. Add:
   ```
   VITE_API_URL = https://your-render-api.onrender.com/api
   ```
5. **Deployments** → Redeploy latest commit

---

## 8. Test Live Application

| Step               | URL                                                            | Expected              |
| ------------------ | -------------------------------------------------------------- | --------------------- |
| **Frontend**       | `https://your-project.vercel.app`                              | Product listing page  |
| **Backend Health** | `https://your-api.onrender.com/api/health`                     | Health check response |
| **Products API**   | `https://your-api.onrender.com/api/products`                   | JSON with products    |
| **Product Page**   | `https://your-project.vercel.app/products/apple-iphone-17-pro` | Full product details  |

---

## 9. Seed Database on Production

### Via Render Dashboard:

1. **Render** → Your Web Service
2. **Shell** tab
3. Run:
   ```bash
   cd backend
   npm run seed
   ```

Or via local terminal (if you have same MongoDB_URI):

```bash
MONGODB_URI="your_atlas_connection_string" npm run seed
```

---

## 10. GitHub Repository Best Practices

### Add Files to Repository:

```bash
# Ensure .env files are NOT committed
cat > .gitignore << EOF
node_modules/
.env
.env.local
dist/
dist-ssr/
*.local
.DS_Store
EOF

# Push all changes
git add .
git commit -m "Add environment examples and deployment configs"
git push
```

### Branch Protection (GitHub Settings):

1. Go to **Settings** → **Branches**
2. Add rule for `main` branch
3. **Require pull request reviews before merging** (optional)
4. **Require status checks to pass** (optional)

---

## 11. Continuous Deployment (CI/CD)

Your setup already has auto-deployment:

- **Vercel:** Automatically deploys on `git push` to main
- **Render:** Automatically deploys on `git push` to main

No additional GitHub Actions needed!

---

## 12. Monitoring & Logs

### Vercel:

- **Deployments** tab → View logs
- **Functions** tab → Server-side logs (if applicable)

### Render:

- **Logs** tab → Real-time application logs
- **Metrics** tab → CPU, Memory, Network usage

---

## Troubleshooting

| Issue                            | Solution                                                                   |
| -------------------------------- | -------------------------------------------------------------------------- |
| **Vercel: Build fails**          | Check `npm run build` works locally; check Node version in Vercel settings |
| **Render: Can't connect to DB**  | Verify MongoDB URI is correct; check IP whitelist in Atlas                 |
| **Frontend can't reach backend** | Verify `VITE_API_URL` in Vercel is correct; check CORS in backend          |
| **Products not showing**         | Seed database on production: `npm run seed` from Render shell              |
| **Cold start on Render**         | Free tier sleeps after 15 minutes; upgrade to paid tier if needed          |

---

## Environment Variables Checklist

### Frontend (.env - Vercel):

- ✅ `VITE_API_URL` = Backend API base URL

### Backend (.env - Render):

- ✅ `MONGODB_URI` = MongoDB Atlas connection string
- ✅ `FRONTEND_URL` = Vercel frontend URL (for CORS)
- ✅ `NODE_ENV` = production
- ✅ `PORT` = 10000 (Render default)

---

## Final Checklist

- ✅ Repository created on GitHub
- ✅ All code committed and pushed
- ✅ Frontend deployed on Vercel
- ✅ Backend deployed on Render
- ✅ MongoDB Atlas cluster set up
- ✅ Environment variables configured
- ✅ Database seeded with products
- ✅ Live application tested and working

---

## Support & Documentation

- **[Vercel Docs](https://vercel.com/docs)**
- **[Render Docs](https://render.com/docs)**
- **[MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)**
- **[React Router Docs](https://reactrouter.com/)**
- **[Express.js Docs](https://expressjs.com/)**

---

**Happy Coding!** 🚀
