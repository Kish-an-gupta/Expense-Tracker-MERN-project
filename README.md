This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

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

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.



/*********************************************************/


Step 1- ![alt text](step1.png)

step2 - 
shadcn - tailwind css library
npx shadcn@latest init

Header.jsx -> logoipsum website used for - logo used in page

Hero.jsx -> HyperUI library - prebuilt components of Tailwind CSS used for Hero page

clerk - clerk is used for authentication service . Create account in clerk to use it for free
INSTALLATION - npm install @clerk/nextjs

SideNav -> Luicide library used for icons automatically gets installed with shadcn lib.

Backend ------
Postgres SQL  --  database
Drizzle ORM   --  alternate to prisma , Drizzle make req to pull and push data
Neon - Serverless Postgres SQL 


NOTE - If any problem then store the env file url of database in dbConfig.jsx file in process.env.databse_url.  replace the database url link with env file heading of databse url in drizzle.config.js


Shadcn-component - Dialoginstalled, sonner Installed

Moment Library - npm i moment -> installed . This library is basically to format the date according to the need

Recharts Library - npm i recharts -> library used to draw charts like bar chart, line chart, etc.


/*******************//****/****/****/****/*
see for error near about 2hr 2min
/*/*///////****************////***********
















/*********************************************************/
Running the code
open terminal1 - npm run dev   
terminal 2 - npm run db:studio  -> to see database where data stored 

