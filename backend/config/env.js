import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const directory = path.dirname(fileURLToPath(import.meta.url));
const envFile = path.resolve(directory, "..", ".env");

// Carga backend/.env sin dependencias externas (Node >= 20.12).
if (fs.existsSync(envFile) && typeof process.loadEnvFile === "function") {
  process.loadEnvFile(envFile);
}

const toInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) {
  throw new Error("Falta configurar JWT_SECRET en backend/.env");
}

export const env = {
  port: toInt(process.env.PORT, 3001),
  corsOrigin: process.env.CORS_ORIGIN || "*",
  jwtSecret,
  db: {
    host: process.env.DB_HOST || "localhost",
    port: toInt(process.env.DB_PORT, 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD ?? "",
    database: process.env.DB_NAME || "hotel_reservas",
    connectionLimit: toInt(process.env.DB_POOL_LIMIT, 10),
  },
};

//$jwtSecret = node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('hex'))"
//Add-Content -Path .\backend\.env -Value "JWT_SECRET=$jwtSecret"
//pnpm run server