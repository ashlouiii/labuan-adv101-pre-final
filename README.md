# Simple To-Do App

This is a small Next.js to-do application added to `src/pages/index.js` with features:

- Create tasks
- Update (edit) tasks
- Delete tasks
- Mark tasks complete / incomplete
- Filter by **To Do** and **Completed** tabs
- Search tasks

Data persists in the browser `localStorage` under the key `todos:v1`.

Run locally

```powershell
# Install dependencies
npm install

# Run dev server
npm run dev

# Open http://localhost:3000
```

Deploy to Vercel

1. Create a Git repository and push your project to GitHub (or GitLab/Bitbucket).
2. Go to https://vercel.com and import the repository.
3. Vercel detects Next.js and sets the build command to `npm run build` and the output directory automatically.
4. Click Deploy.

Or deploy from the CLI:

```powershell
npm i -g vercel
vercel login
vercel
```

Notes

- The app uses client-side state and `localStorage`. For multi-user or server-backed storage, replace persistence with an API.
- The project already includes Next.js scripts; Vercel will use them automatically.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.js`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/pages/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn-pages-router) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/pages/building-your-application/deploying) for more details.
