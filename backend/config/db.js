import mysql from "mysql2/promise";
import { env } from "./env.js";

const { connectionLimit, ...connection } = env.db;

export const pool = mysql.createPool({
  ...connection,
  waitForConnections: true,
  connectionLimit,
  queueLimit: 0,
  dateStrings: true,
  decimalNumbers: true,
  charset: "utf8mb4",
});

export async function testConnection() {
  const connection = await pool.getConnection();
  try {
    await connection.ping();
  } finally {
    connection.release();
  }
}
