import { Router } from "express";
import {
  actualizar,
  cambiarEstado,
  crear,
  eliminar,
  listar,
  obtener,
  resumen,
} from "../controllers/pagos.controller.js";

const router = Router();

router.get("/", listar);
router.get("/resumen", resumen);
router.get("/:id", obtener);
router.post("/", crear);
router.put("/:id", actualizar);
router.patch("/:id/estado", cambiarEstado);
router.patch("/:id", actualizar);
router.delete("/:id", eliminar);

export default router;
