import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./utils/schema.jsx",   // your schema file
  out: "./drizzle",              // migrations folder
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.NEXT_PUBLIC_DATABASE_URL,
  },
});
