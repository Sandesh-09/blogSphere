# BlogSphere Backend

Express.js API for BlogSphere with MongoDB Atlas, Mongoose, JWT authentication, HTTP-only cookie sessions, validation, and protected post ownership checks.

## Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## Environment Variables

```env
PORT=5000
MONGODB_URI=mongodb+srv://USER:PASSWORD@cluster.mongodb.net/blogsphere
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:3000
```

## API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/posts`
- `GET /api/posts?mine=true`
- `GET /api/posts/:slug`
- `POST /api/posts`
- `PUT /api/posts/:id`
- `DELETE /api/posts/:id`
