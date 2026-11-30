
const { Pool } = require("pg");

// Determine whether the application is running in production.
const isProduction = process.env.NODE_ENV === "production";

// Use Render's connection string in production.
// Keep the existing local PostgreSQL configuration for development.
const pool = new Pool(
  process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL,
        ssl: isProduction
          ? { rejectUnauthorized: false }
          : false,
      }
    : {
        user: process.env.PGUSER || "postgres",
        host: process.env.PGHOST || "localhost",
        database: process.env.PGDATABASE || "PokeVault",
        password:
          process.env.POKEVAULT_DB_PASSWORD ||
          process.env.PGPASSWORD,
        port: Number(process.env.PGPORT || 5442),
      }
);

module.exports = pool;
