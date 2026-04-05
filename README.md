# 💰 Finance Tracker Backend API

A RESTful backend API for managing personal finance records, including income and expenses, with secure user authentication.

---

## 🚀 Features

* 🔐 User Authentication (JWT)
* 👤 Register & Login
* 💵 Add Income & Expense Records
* 📊 Get All Records (User-specific)
* ✏️ Update Records
* ❌ Delete Records
* 📈 Financial Summary (Income, Expense, Balance)
* 🔒 Protected Routes (Authorization)

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Token (JWT)
* bcrypt

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone <your-repo-url>
cd finance-backend
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Create `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

### 4️⃣ Run the server

```bash
npm run dev
```

Server will start at:

```
http://localhost:5000
```

---

## 🔐 Authentication

All protected routes require a JWT token.

### Header format:

```http
Authorization: Bearer YOUR_TOKEN
```

---

## 📌 API Endpoints

---

### 👤 User Routes

#### ✅ Register User

```http
POST /api/users/register
```

**Body:**

```json
{
  "name": "Sri",
  "email": "sri@gmail.com",
  "password": "123456"
}
```

---

#### ✅ Login User

```http
POST /api/users/login
```

**Body:**

```json
{
  "email": "sri@gmail.com",
  "password": "123456"
}
```

---

### 💵 Record Routes (Protected)

---

#### ➕ Create Record

```http
POST /api/records
```

**Body:**

```json
{
  "amount": 500,
  "type": "expense",
  "category": "food",
  "notes": "Lunch"
}
```

---

#### 📄 Get All Records

```http
GET /api/records
```

---

#### ✏️ Update Record

```http
PUT /api/records/:id
```

**Body:**

```json
{
  "amount": 1000,
  "category": "shopping"
}
```

---

#### ❌ Delete Record

```http
DELETE /api/records/:id
```

---

### 📊 Summary

#### 📈 Get Financial Summary

```http
GET /api/summary
```

**Response Example:**

```json
{
  "totalIncome": 5000,
  "totalExpense": 2000,
  "balance": 3000
}
```

---

## 🧠 Assumptions

* Each user can only access their own records
* JWT is used for authentication and authorization
* Records are categorized as either `income` or `expense`

---

## ⚠️ Known Limitations

* No pagination for records
* No advanced filtering (date range, etc.)
* Basic validation only

---

## 🚀 Future Improvements

* Pagination & filtering
* Monthly/weekly analytics
* Budget tracking
* Frontend integration (React)
* Deployment (Render / Vercel)

---

## 👨‍💻 Author

Developed by **[Srimathi]**

---

## ⭐ Conclusion

This project demonstrates backend development skills including API design, authentication, database modeling, and secure data handling.
