require("dotenv").config();
const { Pool } = require("pg");

const pool = process.env.DATABASE_URL
  ? new pool({
      connectionString: process.env.DATABASE_URL,
      connectionTimeoutmillis: 30000,
    })
  : new Pool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT,
    });

pool.on("error", (err) => {
  console.error("Unexpected error on idle client", err.message);
});

module.exports = pool;
