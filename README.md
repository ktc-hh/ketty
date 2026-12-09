This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Class Answers

**Why do we `await params` in Next.js 16?**
Route params are asynchronous in Next.js 16, so we await them before reading values such as the slug.

**When does `loading.tsx` show, and when does `error.tsx` show?**
`loading.tsx` appears while a route is waiting to render. `error.tsx` appears when an uncaught error happens in that route segment or one of its children.

**Why must `error.tsx` start with `"use client"`?**
Error boundaries need client-side React behavior, including the interactive Try again button, so the file must be a Client Component.
You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Searchable Projects Lab

1. `ProjectSearch` and `FavoriteButton` are Client Components because typing into the search field and saving a favorite need browser-side state and interaction. The project list and project detail pages stay Server Components.
2. The `/projects` page does not need client-side state or browser APIs; it can render the project data on the server and send only the interactive search component to the browser.
3. The server page imports the project array and passes it to `ProjectSearch` as a prop. The array contains plain serializable project data, not functions, so the client component can filter it and create links to each project page.
