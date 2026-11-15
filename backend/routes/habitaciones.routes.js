import { Router } from "express";
import {
  actualizar,
  cambiarEstado,
  crear,
  disponibles,
  eliminar,
  listar,
  obtener,
} from "../controllers/habitaciones.controller.js";

const router = Router();

router.get("/", listar);
router.get("/disponibles", disponibles);
router.get("/:id", obtener);
router.post("/", crear);
router.put("/:id", actualizar);
router.patch("/:id/estado", cambiarEstado);
router.patch("/:id", actualizar);
router.delete("/:id", eliminar);

export default router;
