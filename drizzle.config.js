import "dotenv/config";
import { defineConfig } from "drizzle-kit";


export default defineConfig({
  schema: "./utils/schema.jsx",   // your schema file
  out: "./drizzle",              // migrations folder
  dialect: "postgresql",
  dbCredentials: {
    url: 'postgresql://neondb_owner:npg_FuAD7WQwXS8V@ep-lucky-band-a77mmrh4-pooler.ap-southeast-2.aws.neon.tech/Expense%20tracker?sslmode=require&channel_binding=require',
  },
});
