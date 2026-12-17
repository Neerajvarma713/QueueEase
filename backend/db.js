require("dotenv").config();

const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on("connect", () => {
  console.log("Database connected");
});

pool.on("error", (error) => {
  console.error("Database error:", error);
});

module.exports = pool;