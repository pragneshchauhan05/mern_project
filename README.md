
# MERN Project

A full-stack MERN application development setup.

## Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS 4

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Security & Testing
- Helmet
- CORS
- Environment Variables
- ESLint
- Vitest
- Supertest

## Project Structure

- frontend/ - React application
- backend/ - Express API
- backend/tests/ - Backend test cases

## Setup

### Backend
cd backend
npm install
npm run dev

### Frontend
cd frontend
npm install
npm run dev

## Testing

cd backend
npm test
npm run lint

## Environment Variables

Create backend/.env using backend/.env.example as reference.

## Docker

Start all services (Frontend, Backend, and MongoDB) using Docker Compose:

```bash
docker compose up --build
```

Services:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api/health
- MongoDB: mongodb://localhost:27017/mern_project

To stop and remove containers:

```bash
docker compose down
```
