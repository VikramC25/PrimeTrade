# PrimeTrade

PrimeTrade is a scalable, robust full-stack E-commerce platform. It features a modern React frontend and a secure Node.js/Express backend with MongoDB.

---

## Features

- **Authentication & Authorization**: Secure JWT-based auth with refresh tokens.
- **Role-Based Access Control**: Differentiated experiences for `admin` and `user` roles.
- **Product Management**: Full CRUD operations for products (Admins only).
- **Search & Filtering**: Search products by name, filter by category, and paginate results.
- **Modern UI**: Clean, responsive light-themed interface.
- **API Documentation**: Interactive Swagger documentation.

---

## Tech Stack

### Frontend (`/client`)
- **Framework**: React.js with Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios (with response interceptors for seamless JWT refresh)
- **Styling**: Vanilla CSS

### Backend (`/server`)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB & Mongoose
- **Security**: Helmet, Express Rate Limit, Mongo Sanitize, BcryptJS, JWT
- **Documentation**: Swagger UI

---

## ⚙️ Getting Started

Follow these steps to set up the project locally.

### 1. Prerequisites
- Node.js installed on your machine.
- A MongoDB cluster (e.g., MongoDB Atlas) or a local MongoDB server.

### 2. Clone and Install Dependencies

Open your terminal and install dependencies for both the `server` and `client`.

```bash
# Install Server Dependencies
cd server
npm install

# Install Client Dependencies
cd ../client
npm install
```

### 3. Environment Variables Setup

In the `server` directory, configure your `.env` file with the following variables:

```env
# server/.env
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=your_super_secret_jwt_key
JWT_REFRESH_SECRET=your_refresh_secret_jwt_key
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
```
*Note: Ensure you replace `your_mongodb_connection_string_here` with your actual MongoDB connection URI from MongoDB Atlas or your local DB.*

### 4. Seed the Database (Optional but Recommended)

To quickly get started with sample data and an Admin account, run the seed script from the `server` folder:

```bash
cd server
npm run seed
```
**Default Seeded Accounts:**
- **Admin**: `admin@primetrade.com` / `admin123`
- **User**: `john@example.com` / `user1234`

### 5. Running the Application

You will need two separate terminal windows running simultaneously.

**Terminal 1: Start the Backend Server**
```bash
cd server
npm run dev
# or: node src/server.js
```
*The server will run at `http://localhost:5000`*

**Terminal 2: Start the Frontend Client**
```bash
cd client
npm run dev
```
*The React app will open at `http://localhost:5173`*

---

## 📚 API Documentation

The backend includes auto-generated interactive API documentation via Swagger.
Once your backend server is running, you can explore the endpoints and test the APIs directly in your browser by visiting:

**http://localhost:5000/api-docs**

---

## 🗂️ Project Structure

```text
PrimeTrade/
├── client/
│   ├── src/
│   │   ├── api/          # Axios instance & interceptors
│   │   ├── components/   # Reusable UI components & Auth guards
│   │   ├── context/      # React context (Auth context)
│   │   ├── pages/        # Main pages (Dashboard, Products, Login, etc.)
│   │   ├── index.css     # Global styles
│   │   └── App.jsx       # App layout and routing
│   └── vite.config.js    # Vite configuration & proxy settings
│
└── server/
    ├── src/
    │   ├── config/       # DB connection and Swagger config
    │   ├── controllers/  # Route logic
    │   ├── middleware/   # Auth, Validation, Error Handling
    │   ├── models/       # Mongoose schemas
    │   ├── routes/       # Express routes
    │   ├── utils/        # Utility classes (like AppError)
    │   ├── app.js        # Express app initialization
    │   ├── seed.js       # Database seeder script
    │   └── server.js     # Server entry point
    └── .env              # Environment configurations
```
