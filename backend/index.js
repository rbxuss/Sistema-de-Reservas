import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { pool, testConnection } from "./config/db.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";
import apiRoutes from "./routes/index.js";

const app = express();

app.disable("x-powered-by");
app.use(
  cors({
    origin:
      env.corsOrigin === "*"
        ? "*"
        : env.corsOrigin.split(",").map((origin) => origin.trim()),
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.json({
    nombre: "API REST - Sistema de Reservas Online",
    version: "1.0.0",
    documentacion: "/api",
    salud: "/api/health",
  });
});

app.use("/api", apiRoutes);
app.use(notFound);
app.use(errorHandler);

const server = app.listen(env.port, () => {
  console.log(`API REST disponible en http://localhost:${env.port}/api`);

  testConnection()
    .then(() => {
      console.log(
        `MySQL conectado: ${env.db.database}@${env.db.host}:${env.db.port}`
      );
    })
    .catch((error) => {
      console.error(
        `No se pudo conectar a MySQL: ${error.code || error.message || "error desconocido"}`
      );
    });
});

async function shutdown(signal) {
  console.log(`\n${signal} recibido. Cerrando servidor...`);
  server.close(async () => {
    try {
      await pool.end();
    } catch (error) {
      console.error("Error al cerrar el pool de MySQL:", error.message);
    } finally {
      process.exit(0);
    }
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

export default app;
