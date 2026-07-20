# EdTech Web Application

A full-stack EdTech web application built using the MERN stack. The application provides separate functionalities for **Users** and **Administrators**, including authentication, course management, and bootcamp management.

## Project Structure

```
project-root/
│
├── frontend/          # React Frontend
│   └── project/
│
├── backend           # Node.js + Express Backend
│
└── README.md
```

> **Note:**
> - `frontend/project` contains the React application.
> - `backend` contains the Node.js and Express backend.

---

## Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- CSS
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

---

## Features

### User
- User Registration
- User Login
- JWT Authentication
- Browse Bootcamps
- Browse Courses
- View Course Details

### Admin
- Secure Admin Login
- Create Bootcamp
- Update Bootcamp
- Delete Bootcamp
- Create Course
- Update Course
- Delete Course

---

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd <repository-folder>
```

---

### 2. Install Frontend Dependencies

```bash
cd frontend/project
npm install
```

---

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

---

## Running the Application

### Start the Backend Server

Open a terminal:

```bash
cd backend
npm run dev
```

---

### Start the Frontend

Open another terminal:

```bash
cd frontend/project
npm run dev
```

---

## Environment Variables

Create a `.env` file inside the `backend` folder.

Example:

```env
PORT=5000

MONGO_URI=mongodb://localhost:27017/edtech_db

JWT_SECRET=your_dummy_jwt_secret_12345
```

---

## Frontend URL

```
http://localhost:5173
```

---

## Backend URL

```
http://localhost:5000
```

---

## API Modules

- Authentication
- Users
- Bootcamps
- Courses

---

## Folder Structure

### Frontend

```
frontend/project
│
├── src
│   ├── assets
│   ├── components
│   ├── pages
│   ├── context
│   ├── services
│   ├── routes
│   └── App.jsx
│
├── public
└── package.json
```

### Backend

```
backend
│
├── config
├── controllers
├── middleware
├── models
├── routes
├── utils
├── server.js
└── package.json
```

---

## Available Scripts

### Frontend

```bash
npm run dev
```

Starts the React development server.

---

### Backend

```bash
npm run dev
```

Starts the Express server using Nodemon.

---

## Future Improvements

- Image Upload
- Payment Gateway Integration
- Student Enrollment
- Wishlist
- Search & Filters
- Email Verification
- Forgot Password
- Role-Based Authorization
- Dashboard Analytics

---

## Author

**Hari Chandana Kedari**

Frontend Developer | MERN Stack Developer