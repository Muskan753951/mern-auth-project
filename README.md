# MERN Authentication Dashboard

A beginner-friendly full-stack authentication app built with:

- React.js + Tailwind CSS
- Node.js + Express.js
- MongoDB + Mongoose
- JWT authentication

## Project Structure

```text
Dashboard/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   ├── .env.example
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```

## Features

- User signup and login
- Password hashing with `bcrypt`
- JWT-based authentication
- Protected dashboard route
- MongoDB user storage
- Responsive UI with Tailwind CSS
- Form validation and loading states
- Logout support

## Backend Setup

1. Open a terminal in the `backend` folder.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file using `.env.example`.
4. Add your MongoDB Atlas connection string and JWT secret.
5. Start the backend server:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`.

## Frontend Setup

1. Open a terminal in the `frontend` folder.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file using `.env.example`.
4. Start the frontend app:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`.

## MongoDB Atlas Setup

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register).
2. Create a database user with username and password.
3. Add your IP address in **Network Access**. For quick testing, you can allow `0.0.0.0/0`.
4. Copy the connection string and paste it into `backend/.env` as `MONGO_URI`.
5. Replace `<password>` in the connection string with your actual database password.

## API Endpoints

### Authentication

- `POST /api/auth/signup`
- `POST /api/auth/login`

### Protected User Route

- `GET /api/user/profile`

Send the JWT token in the `Authorization` header:

```text
Bearer your_jwt_token
```

## Deployment Guide

### Frontend on Vercel

1. Push the project to GitHub.
2. Import the `frontend` folder into Vercel.
3. Add environment variable:

```text
VITE_API_BASE_URL=https://your-render-backend-url.onrender.com/api
```

4. Build command:

```text
npm run build
```

5. Output directory:

```text
dist
```

### Frontend on Netlify

1. Connect your GitHub repository to Netlify.
2. Set base directory to `frontend`.
3. Set build command to `npm run build`.
4. Set publish directory to `frontend/dist`.
5. Add:

```text
VITE_API_BASE_URL=https://your-render-backend-url.onrender.com/api
```

### Backend on Render

1. Create a new **Web Service** on Render.
2. Connect your GitHub repository.
3. Set root directory to `backend`.
4. Use:

```text
Build Command: npm install
Start Command: npm start
```

5. Add environment variables:

```text
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=https://your-frontend-domain.vercel.app
```

## Notes

- Update `CLIENT_URL` in the backend for your deployed frontend domain.
- Update `VITE_API_BASE_URL` in the frontend for your deployed backend domain.
- Use a strong JWT secret in production.
