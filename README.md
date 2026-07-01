# Full-Stack MERN Blog Website

A modern, responsive full-stack blog application built with React, Node.js, Express, and MongoDB.

## Features

- **User Authentication**: Register, Login, and Logout using JWT tokens and bcrypt for secure password hashing.
- **Blog Management**: Full CRUD operations (Create, Read, Update, Delete) for blog posts.
- **Protected Routes**: Only logged-in users can create, edit, or delete their own posts.
- **Personal Dashboard**: Users have a dedicated dashboard to manage their articles.
- **Modern UI**: Clean, responsive, card-based interface with a premium color scheme using Vanilla CSS variables.

## Tech Stack

- **Frontend**: React (Vite), React Router v6, Axios, Lucide React (Icons).
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Atlas).
- **Authentication**: JSON Web Tokens (JWT), bcrypt.

## Setup Instructions

### Prerequisites
- Node.js installed on your local machine.
- A MongoDB Atlas connection string (or a local MongoDB instance).

### 1. Backend Setup

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory based on the `.env.example` file:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_atlas_connection_string_here
   JWT_SECRET=your_secret_key_here
   ```
4. Start the backend server:
   ```bash
   npm run dev
   # Note: For production use `npm start`
   # You might need to add "dev": "nodemon server.js" to backend package.json scripts
   # Otherwise run `node server.js`
   ```

### 2. Frontend Setup

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

### 3. Usage

1. Open your browser and go to `http://localhost:5173`.
2. Register a new account.
3. Start creating blog posts!

## API Documentation

- `POST /api/auth/register` - Register a new user.
- `POST /api/auth/login` - Authenticate a user and get a JWT token.
- `GET /api/blogs` - Fetch all blog posts.
- `GET /api/blogs/:id` - Fetch a single blog post by ID.
- `POST /api/blogs` - Create a new blog post (Requires Auth).
- `PUT /api/blogs/:id` - Update a blog post (Requires Auth, must be author).
- `DELETE /api/blogs/:id` - Delete a blog post (Requires Auth, must be author).

## Deployment

### Frontend (Netlify/Vercel)
1. Set the build command to `npm run build` and the output directory to `dist`.
2. Ensure you have a redirect rule for SPAs if using Netlify (`_redirects` file with `/* /index.html 200`).

### Backend (Render/Heroku)
1. Add a `start` script to `package.json`: `"start": "node server.js"`.
2. Provide the `MONGO_URI` and `JWT_SECRET` in the platform's environment variables settings.
