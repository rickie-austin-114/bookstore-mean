# MEAN Bookstore App (Auth + CRUD)

A full-stack bookstore app using:
- **MongoDB** + **Express** + **Angular** + **Node.js**
- JWT-based authentication (register/login)
- Protected book CRUD per authenticated user

## Project Structure

```text
bookstore-mean/
  server/   # Express + Mongo API
  client/   # Angular frontend
```

## 1) Backend Setup (`server`)

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

Backend runs at `http://localhost:5001`.

### Backend API

- `POST /api/auth/register` - create account
- `POST /api/auth/login` - login and get token
- `GET /api/auth/profile` - current user profile (protected)
- `GET /api/books` - list current user's books (protected)
- `POST /api/books` - create a book (protected)
- `GET /api/books/:id` - get one book (protected)
- `PUT /api/books/:id` - update one book (protected)
- `DELETE /api/books/:id` - delete one book (protected)

## 2) Frontend Setup (`client`)

```bash
cd client
npm install
npm start
```

Frontend runs at `http://localhost:4200`.

## Auth Flow

1. User registers or logs in.
2. Backend returns JWT + user data.
3. Frontend stores JWT in `localStorage`.
4. Angular HTTP interceptor sends `Authorization: Bearer <token>` for protected APIs.

## Notes

- Make sure MongoDB is running locally or update `MONGO_URI` in `server/.env`.
- CORS is enabled in backend for local development.
