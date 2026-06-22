# BlogSphere Frontend

Next.js 15 App Router frontend for BlogSphere. It uses TypeScript, Tailwind CSS, Axios, React Hook Form, Zod, and react-markdown.

## Setup

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

## Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Routes

- `/` - SSR homepage with newest posts first
- `/posts/[slug]` - SSR markdown post detail
- `/login` - user login
- `/register` - user registration
- `/dashboard` - authenticated post management
- `/posts/create` - create post
- `/posts/[id]/edit` - edit own post
