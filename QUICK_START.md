# 🚀 Quick Start Guide

Get the 1Fi EMI Store running locally in **5 minutes**.

---

## Prerequisites

- **Node.js** v18+ ([Download](https://nodejs.org/))
- **MongoDB** ([Download or use MongoDB Atlas Free Tier](https://www.mongodb.com/cloud/atlas))
- **Git** ([Download](https://git-scm.com/))
- **npm** (comes with Node.js)

---

## Option 1: Using Setup Script (Windows)

### Windows Users

```bash
# Navigate to project
cd 1Fi

# Run setup script
setup.bat
```

This will:

1. ✅ Install frontend dependencies
2. ✅ Install backend dependencies
3. ✅ Seed the database
4. ✅ Show next steps

---

## Option 2: Manual Setup

### Clone / Navigate to Project

```bash
cd 1Fi
```

### Install Dependencies

**Frontend:**

```bash
npm install
```

**Backend:**

```bash
cd backend
npm install
cd ..
```

### Setup Database (MongoDB)

**Option A: Local MongoDB**

```bash
# Make sure MongoDB is running on your system
# Then seed the database
cd backend
npm run seed
cd ..
```

**Option B: MongoDB Atlas (Cloud)**

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster (M0 Free Tier)
3. Create a database user
4. Get connection string
5. Update `backend/.env`:
   ```env
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/1fi_emi_store
   ```
6. Seed database:
   ```bash
   cd backend
   npm run seed
   cd ..
   ```

### Create Environment Files

**Frontend - Already Created**

- `.env` file is ready in root

**Backend - Create if Needed**

```bash
# backend/.env should contain:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/1fi_emi_store
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

---

## Start the Application

### Terminal 1 - Backend Server

```bash
cd backend
npm run dev
```

✅ Server runs at `http://localhost:5000`

### Terminal 2 - Frontend Dev Server

```bash
# From root directory (1Fi/)
npm run dev
```

✅ Frontend runs at `http://localhost:5173`

### Open in Browser

```
http://localhost:5173
```

---

## 🧪 Test the Application

### Home Page

- ✅ View 3 featured products
- ✅ See product cards with prices
- ✅ View EMI starting prices

### Product Page

- ✅ Click on any product
- ✅ Toggle colors and storage
- ✅ Select EMI plans
- ✅ See price updates
- ✅ View product variants

### EMI Selection

- ✅ Select different tenure options
- ✅ See monthly amounts
- ✅ View total payable amount
- ✅ Check cashback information
- ✅ Click "Proceed" button
- ✅ See confirmation modal

### API Testing

```bash
# Health check
curl http://localhost:5000/api/health

# Get all products
curl http://localhost:5000/api/products

# Get single product
curl http://localhost:5000/api/products/apple-iphone-17-pro

# Get product with filters
curl "http://localhost:5000/api/products?brand=Apple&limit=5"
```

---

## 📊 Database Seeding

After running `npm run seed`, you should see:

```
Connected to MongoDB for seeding...
Cleared existing products
Seeded 3 products successfully

Products seeded:
 - Apple iPhone 17 Pro (slug: apple-iphone-17-pro) | 7 variants
 - Samsung Galaxy S25 Ultra (slug: samsung-galaxy-s25-ultra) | 6 variants
 - OnePlus 13 (slug: oneplus-13) | 6 variants

Database seeding complete!
```

---

## 🔧 Troubleshooting

### Frontend won't start

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run dev
```

### Backend won't start

```bash
# Check if port 5000 is in use
# Use different port in .env
PORT=5001

# Make sure MongoDB is running
# On Windows: Check MongoDB service
# On Mac: brew services start mongodb-community
# On Linux: sudo systemctl start mongod
```

### MongoDB connection fails

```bash
# Verify connection string in backend/.env
# Test connection:
node -e "console.log(require('mongoose'))"

# Check if MongoDB is running:
# Windows: Services → MongoDB Server
# Mac: brew services list | grep mongo
# Linux: systemctl status mongod
```

### "Cannot GET /api/products"

```bash
# Make sure backend is running
# Check backend terminal shows: "Server running on port 5000"
# Verify VITE_API_URL in frontend .env is correct
```

### Products not showing

```bash
# Reseed database
cd backend
npm run seed
```

---

## 📁 Project URLs

| Page             | URL                                                       |
| ---------------- | --------------------------------------------------------- |
| Home             | `http://localhost:5173`                                   |
| iPhone 17 Pro    | `http://localhost:5173/products/apple-iphone-17-pro`      |
| Galaxy S25 Ultra | `http://localhost:5173/products/samsung-galaxy-s25-ultra` |
| OnePlus 13       | `http://localhost:5173/products/oneplus-13`               |
| Backend Health   | `http://localhost:5000/api/health`                        |
| Products API     | `http://localhost:5000/api/products`                      |

---

## 📝 Available Commands

### Frontend

```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

### Backend

```bash
npm run dev        # Start with auto-reload (nodemon)
npm start          # Start production
npm run seed       # Seed database with sample data
```

---

## 🎨 Customize (Optional)

### Change Colors

Edit `src/index.css` → `:root` section

### Add More Products

Edit `backend/src/seed.js` and add to products array, then run `npm run seed`

### Change EMI Plans

Modify `generateEmiPlans()` function in `backend/src/seed.js`

### Update Styling

Edit `src/index.css` and `src/App.css`

---

## 📚 Learn More

- [README.md](./README.md) - Full documentation
- [GITHUB_DEPLOYMENT_GUIDE.md](./GITHUB_DEPLOYMENT_GUIDE.md) - Deploy to production
- [ASSIGNMENT_CHECKLIST.md](./ASSIGNMENT_CHECKLIST.md) - Requirements verification

---

## ✅ You're All Set!

You now have:

- ✅ All 3 products loaded
- ✅ 19 total product variants
- ✅ UI fully functional
- ✅ APIs working
- ✅ Database populated

**Enjoy exploring 1Fi!** 🎉

---

**Questions?** Check the [README.md](./README.md) or [troubleshooting guide](./GITHUB_DEPLOYMENT_GUIDE.md#troubleshooting)
