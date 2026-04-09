import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

// Connection string from environment variable
const connectionString = process.env.DATABASE_URL!;

// Create postgres.js client
// For Next.js, we use a singleton pattern to avoid creating
// multiple connections during hot reloads in development
const globalForDb = globalThis as unknown as {
  connection: postgres.Sql | undefined;
};

const connection = globalForDb.connection ?? postgres(connectionString, {
  prepare: false, // Required for Supabase Transaction Pooler (port 6543)
});

if (process.env.NODE_ENV !== "production") {
  globalForDb.connection = connection;
}

// Create and export the Drizzle instance with schema
export const db = drizzle(connection, { schema });
