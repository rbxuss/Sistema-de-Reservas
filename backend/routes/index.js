import { Router } from "express";
import { pool } from "../config/db.js";
import dashboardRoutes from "./dashboard.routes.js";
import habitacionesRoutes from "./habitaciones.routes.js";
import pagosRoutes from "./pagos.routes.js";
import reservasRoutes from "./reservas.routes.js";
import serviciosRoutes from "./servicios.routes.js";
import usuariosRoutes from "./usuarios.routes.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    nombre: "API REST - Sistema de Reservas Online",
    version: "1.0.0",
    recursos: {
      usuarios: "/api/usuarios",
      habitaciones: "/api/habitaciones",
      reservas: "/api/reservas",
      pagos: "/api/pagos",
      servicios: "/api/servicios",
      dashboard: "/api/dashboard",
      salud: "/api/health",
    },
  });
});

router.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({
      estado: "ok",
      base_de_datos: "conectada",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(503).json({
      estado: "error",
      base_de_datos: "no disponible",
      ...(process.env.NODE_ENV !== "production"
        ? { detalle: error.code || error.message || "error desconocido" }
        : {}),
    });
  }
});

router.use("/usuarios", usuariosRoutes);
router.use("/habitaciones", habitacionesRoutes);
router.use("/reservas", reservasRoutes);
router.use("/pagos", pagosRoutes);
router.use("/servicios", serviciosRoutes);
router.use("/dashboard", dashboardRoutes);

export default router;
