/**
 * Supabase Seed Script (via Drizzle ORM)
 *
 * Seeds the remote Supabase database with initial users.
 * Run with: npm run db:seed
 *
 * Requires .env.local to be configured with:
 *   - DATABASE_URL
 */

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import bcrypt from "bcryptjs";
import { config } from "dotenv";
import { users } from "../src/lib/db/schema";
import { eq } from "drizzle-orm";

// Load environment variables from .env.local
config({ path: ".env.local" });

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error("❌ Missing DATABASE_URL in .env.local");
  process.exit(1);
}

const connection = postgres(databaseUrl, { prepare: false, max: 1 });
const db = drizzle(connection);

// Define seed users
const seedUsers = [
  {
    name: "Admin User",
    email: "admin@example.com",
    password: "admin123",
    role: "admin" as const,
  },
  {
    name: "John Doe",
    email: "user@example.com",
    password: "user123",
    role: "user" as const,
  },
  {
    name: "Jane Smith",
    email: "jane@example.com",
    password: "user123",
    role: "user" as const,
  },
  {
    name: "Bob Wilson",
    email: "bob@example.com",
    password: "user123",
    role: "user" as const,
  },
];

async function seed() {
  console.log("🌱 Starting database seed...\n");

  for (const user of seedUsers) {
    // Check if user already exists
    const [existingUser] = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, user.email))
      .limit(1);

    if (existingUser) {
      console.log(`⏭️  Skipping ${user.email} (already exists)`);
      continue;
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(user.password, 10);

    // Insert user
    await db.insert(users).values({
      name: user.name,
      email: user.email,
      password: hashedPassword,
      role: user.role,
    });

    console.log(`✅ Seeded ${user.role}: ${user.name} (${user.email})`);
  }

  console.log("\n🎉 Seed complete!");

  // Close the connection
  await connection.end();
}

seed().catch(async (err) => {
  console.error("❌ Seed failed:", err);
  await connection.end();
  process.exit(1);
});
