# 1Fi EMI Store — Full Stack Developer Assignment

A full-stack web application that displays smartphones with multiple EMI plans backed by mutual funds, similar to Snapmint.

## 🚀 Live Demo

- **Frontend:** [Deployed on Vercel](https://1fi-emi-store.vercel.app) *(deploy after build)*
- **Backend API:** [Deployed on Render](https://1fi-emi-api.onrender.com) *(deploy after build)*

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite, Vanilla CSS |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **Routing** | React Router DOM v6 |
| **HTTP Client** | Axios |
| **Dev Tools** | Nodemon, ESLint |

---

## 📁 Project Structure

```
1Fi/
├── src/                      # React Frontend
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── EmiPlanSelector.jsx
│   │   ├── ProceedModal.jsx
│   │   └── Toast.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── ProductPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   │   └── helpers.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── models/
│   │   │   └── Product.js
│   │   ├── controllers/
│   │   │   └── productController.js
│   │   ├── routes/
│   │   │   └── productRoutes.js
│   │   ├── server.js
│   │   └── seed.js
│   └── package.json
├── package.json
├── vite.config.js
├── index.html
└── README.md
```

---

## ⚙️ Setup & Run Instructions

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- **MongoDB** running locally (or a MongoDB Atlas URI)

---

### 1. Clone & Install

```bash
# Clone the repository
git clone <your-repo-url>
cd 1Fi

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

---

### 2. Configure Environment Variables

**Frontend** (`.env` in root):
```env
VITE_API_URL=http://localhost:5000/api
```

**Backend** (`backend/.env`):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/1fi_emi_store
NODE_ENV=development
```

> **MongoDB Atlas:** Replace `MONGODB_URI` with your Atlas connection string:
> `mongodb+srv://<user>:<password>@cluster.mongodb.net/1fi_emi_store`

---

### 3. Seed the Database

```bash
cd backend
npm run seed
```

Expected output:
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

### 4. Start the Backend

```bash
cd backend
npm run dev
```

Server runs on: `http://localhost:5000`

---

### 5. Start the Frontend

```bash
# In the root directory (1Fi/)
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

### Running Both Simultaneously

Open two terminals:

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
npm run dev
```

---

## 🔗 API Endpoints

### Base URL: `http://localhost:5000/api`

---

#### `GET /api/health`
Health check endpoint.

**Response:**
```json
{
  "success": true,
  "message": "1Fi EMI Store API is running",
  "timestamp": "2026-02-22T05:33:00.000Z"
}
```

---

#### `GET /api/products`
Get all active products (paginated).

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | number | 1 | Page number |
| `limit` | number | 12 | Items per page |
| `category` | string | - | Filter by category |
| `brand` | string | - | Filter by brand |

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "665abc123...",
      "name": "Apple iPhone 17 Pro",
      "slug": "apple-iphone-17-pro",
      "brand": "Apple",
      "category": "Smart Phones",
      "mrp": 134900,
      "price": 127400,
      "image": "https://images.unsplash.com/...",
      "colorOptions": ["Silver", "Black Titanium", "Desert Titanium"],
      "storageOptions": ["256 GB", "512 GB", "1 TB"],
      "variantCount": 7
    }
  ],
  "pagination": {
    "total": 3,
    "page": 1,
    "limit": 12,
    "pages": 1
  }
}
```

---

#### `GET /api/products/:slug`
Get full product details by slug.

**Example:** `GET /api/products/apple-iphone-17-pro`

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "665abc123...",
    "name": "Apple iPhone 17 Pro",
    "slug": "apple-iphone-17-pro",
    "brand": "Apple",
    "category": "Smart Phones",
    "description": "Experience the future with iPhone 17 Pro...",
    "colorOptions": ["Silver", "Black Titanium", "Desert Titanium"],
    "storageOptions": ["256 GB", "512 GB", "1 TB"],
    "seller": "Balaji Infocom",
    "shippingInfo": "Dispatch in less than 48 hours...",
    "variants": [
      {
        "_id": "665xyz456...",
        "name": "iPhone 17 Pro Silver 256GB",
        "storage": "256 GB",
        "color": "Silver",
        "mrp": 134900,
        "price": 127400,
        "images": ["https://..."],
        "inStock": true,
        "emiPlans": [
          {
            "_id": "665plan01...",
            "tenureMonths": 3,
            "monthlyAmount": 42467,
            "interestRate": 0,
            "cashback": 7500,
            "isCashbackApplicable": true,
            "label": "0% EMI"
          },
          {
            "_id": "665plan02...",
            "tenureMonths": 6,
            "monthlyAmount": 21233,
            "interestRate": 0,
            "cashback": 7500,
            "isCashbackApplicable": true,
            "label": "0% EMI"
          },
          {
            "_id": "665plan03...",
            "tenureMonths": 12,
            "monthlyAmount": 10617,
            "interestRate": 0,
            "cashback": 7500,
            "isCashbackApplicable": true,
            "label": "0% EMI"
          }
        ]
      }
    ]
  }
}
```

---

#### `GET /api/products/:slug/variant`
Get a specific variant for a product.

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `color` | string | Color variant |
| `storage` | string | Storage variant |
| `finish` | string | Finish type |

**Example:** `GET /api/products/apple-iphone-17-pro/variant?color=Silver&storage=512 GB`

---

#### `GET /api/products/:slug/emi-plans`
Get EMI plans for a specific variant.

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `variantId` | string | MongoDB ObjectId of variant |

**Example:** `GET /api/products/apple-iphone-17-pro/emi-plans?variantId=665xyz456`

**Response:**
```json
{
  "success": true,
  "data": {
    "variantId": "665xyz456...",
    "variantName": "iPhone 17 Pro Silver 256GB",
    "price": 127400,
    "mrp": 134900,
    "emiPlans": [...]
  }
}
```

---

## 🗄️ Database Schema

### Product Schema (MongoDB)

```javascript
Product {
  name: String (required),
  slug: String (required, unique, indexed),
  brand: String (required),
  category: String (required),
  description: String,
  colorOptions: [String],
  storageOptions: [String],
  seller: String,
  shippingInfo: String,
  isActive: Boolean (default: true),
  variants: [VariantSchema],
  timestamps: (createdAt, updatedAt)
}

VariantSchema {
  name: String (required),
  storage: String,
  color: String,
  finish: String,
  mrp: Number (required),
  price: Number (required),
  images: [String],
  inStock: Boolean (default: true),
  emiPlans: [EmiPlanSchema]
}

EmiPlanSchema {
  tenureMonths: Number (required),
  monthlyAmount: Number (required),
  interestRate: Number (required, default: 0),
  cashback: Number (default: 0),
  isCashbackApplicable: Boolean (default: false),
  label: String
}
```

### Seeded Products

| Product | Slug | Variants | Price Range |
|---------|------|----------|-------------|
| Apple iPhone 17 Pro | `apple-iphone-17-pro` | 7 (3 colors × 3 storage) | ₹1,27,400 – ₹1,62,400 |
| Samsung Galaxy S25 Ultra | `samsung-galaxy-s25-ultra` | 6 (3 colors × 2-3 storage) | ₹1,19,999 – ₹1,69,999 |
| OnePlus 13 | `oneplus-13` | 6 (3 colors × 2 storage) | ₹64,999 – ₹74,999 |

### EMI Plan Calculation

- **0% plans** (3, 6, 12, 24 months): `monthlyAmount = Math.round(price / tenureMonths)`
- **10.5% plans** (36, 48, 60 months): Standard reducing balance formula:
  ```
  monthlyAmount = price × r × (1+r)^n / ((1+r)^n - 1)
  where r = monthlyRate = 0.105/12
  ```
- **Cashback:** ₹7,500 applicable on all plans

---

## 🌐 Product URLs

Each product has a unique URL:
- `http://localhost:5173/products/apple-iphone-17-pro`
- `http://localhost:5173/products/samsung-galaxy-s25-ultra`
- `http://localhost:5173/products/oneplus-13`

---

## 🎨 Key Features

- **Dynamic product pages** with unique URLs per product
- **Variant selection** — color & storage with visual swatches
- **EMI plan selector** with radio buttons (selectable plans)
- **Real-time price updates** when switching variants
- **Cashback information** displayed per plan
- **Confirmation modal** before proceeding with EMI
- **Toast notifications** for user feedback
- **Fully responsive** design (mobile-first)
- **Accessible** with ARIA labels, keyboard navigation, semantic HTML
- **Zero hardcoded data** — all from MongoDB via REST API

---

## 📋 Assignment Checklist

- ✅ Product details: name, variant, MRP, price, image
- ✅ EMI plans: monthly amount, tenure, interest rate, cashback
- ✅ Selectable EMI plans (radio-style)
- ✅ Proceed button with selected plan
- ✅ Data loaded from backend API → MongoDB
- ✅ Unique URLs per product (`/products/:slug`)
- ✅ At least 3 products with 2+ variants each
- ✅ REST API with `/api/products` and `/api/products/:id`
- ✅ MongoDB with proper schema
- ✅ React frontend with CSS (no hardcoded data)
- ✅ Node.js + Express backend
- ✅ README with setup instructions, API docs, tech stack, schema

---

## 📦 Deployment

### Frontend (Vercel)
```bash
# Build
npm run build

# Deploy via Vercel CLI
npx vercel --prod
```

### Backend (Render)
1. Push to GitHub
2. Connect repository on Render
3. Set environment variables:
   - `MONGODB_URI` = your Atlas connection string
   - `PORT` = 10000
4. Set build command: `npm install`
5. Set start command: `npm start`

---

*Built with ❤️ for the 1Fi Full Stack Developer Assignment*
