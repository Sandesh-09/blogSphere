# BlogSphere

BlogSphere is a production-ready full stack blog application with a separate Next.js frontend and Express.js backend API. It supports public reading, markdown post detail pages, secure email/password authentication, and an authenticated dashboard for managing your own posts.

## Features

- Public SSR homepage with newest posts first
- Public SSR post detail pages rendered from markdown
- User registration, login, logout, and current-user session endpoint
- JWT authentication stored in an HTTP-only cookie
- Password hashing with bcryptjs
- Authenticated dashboard for listing, creating, editing, and deleting posts
- Ownership authorization so users cannot edit or delete another user's posts
- Server-side validation with clear HTTP status codes and messages
- Helmet, CORS, environment variables, and MongoDB Atlas support
- Professional Tailwind CSS UI with loading, error, and empty states

## Live Demo

BlogSphere: https://your-vercel-url.vercel.app

## Demo Account

Email: reviewer@gmail.com
Password: Review123

## Repository

GitHub: https://github.com/yourusername/blogsphere

## Tech Stack

Frontend:

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Axios
- React Hook Form
- Zod
- react-markdown

Backend:

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcryptjs
- express-validator
- cors
- dotenv
- helmet

## Folder Structure

```text
blog-app/
├── frontend/
│   ├── package.json
│   ├── next.config.js
│   ├── .env.example
│   ├── README.md
│   └── src/
│       ├── app/
│       ├── components/
│       ├── lib/
│       ├── services/
│       ├── hooks/
│       └── types/
├── backend/
│   ├── package.json
│   ├── .env.example
│   ├── README.md
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── utils/
│       ├── app.js
│       └── server.js
└── README.md
```

## Local Setup

Backend:

```bash
cd blog-app/backend
npm install
npm run dev
```

Frontend:

```bash
cd blog-app/frontend
npm install
npm run dev
```

Open the frontend at `http://localhost:3000`. The backend runs on `http://localhost:5000` by default.

## Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/blogsphere
JWT_SECRET=use-a-long-random-secret
CLIENT_URL=http://localhost:3000
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Never commit real secrets or production connection strings.

## MongoDB Atlas Setup

1. Create a MongoDB Atlas account and a new project.
2. Create a free or dedicated cluster.
3. Add a database user with a strong password.
4. Add your local IP address to Network Access, or configure production access for your host.
5. Copy the connection string and replace the username, password, and database name.
6. Add the final connection string to `backend/.env` as `MONGODB_URI`.

## Deployment Instructions

Backend deployment on Render:

1. Push this repository to GitHub.
2. Create a new Render Web Service.
3. Set the root directory to `blog-app/backend`.
4. Set the build command to `npm install`.
5. Set the start command to `npm start`.
6. Add environment variables: `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, and optional `PORT`.
7. Set `CLIENT_URL` to your Vercel frontend URL.

Frontend deployment on Vercel:

1. Import the GitHub repository into Vercel.
2. Set the root directory to `blog-app/frontend`.
3. Add `NEXT_PUBLIC_API_URL` with your Render backend URL.
4. Deploy.
5. After deployment, update the backend `CLIENT_URL` to the Vercel URL so CORS allows credentials.

## API Documentation

Base URL: `http://localhost:5000/api`

### Auth

`POST /auth/register`

```json
{
  "name": "Demo Writer",
  "email": "demo@example.com",
  "password": "password123"
}
```

Returns `201 Created`, sets an HTTP-only `token` cookie, and returns the user.

`POST /auth/login`

```json
{
  "email": "demo@example.com",
  "password": "password123"
}
```

Returns `200 OK`, sets an HTTP-only `token` cookie, and returns the user.

`POST /auth/logout`

Clears the auth cookie and returns `200 OK`.

`GET /auth/me`

Protected route. Returns the authenticated user.

### Posts

`GET /posts`

Public route. Returns all posts sorted newest first.

`GET /posts?mine=true`

Protected route. Returns posts authored by the authenticated user.

`GET /posts/:slug`

Public route. Returns one post by slug.

`POST /posts`

Protected route.

```json
{
  "title": "My First Post",
  "body": "## Hello\n\nThis is markdown content."
}
```

`PUT /posts/:id`

Protected route. Only the post author can update.

```json
{
  "title": "Updated Title",
  "body": "Updated markdown content."
}
```

`DELETE /posts/:id`

Protected route. Only the post author can delete.

## Validation Rules

- Title: 1 to 200 characters
- Body: 1 to 10,000 characters
- Email: valid email format
- Password: minimum 6 characters