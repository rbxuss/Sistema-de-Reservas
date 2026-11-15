import { Router } from "express";
import {
  actualizar,
  agregarServicio,
  cambiarEstado,
  crear,
  eliminar,
  listar,
  listarServicios,
  obtener,
  quitarServicio,
} from "../controllers/reservas.controller.js";

const router = Router();

router.get("/", listar);
router.get("/:id", obtener);
router.post("/", crear);
router.put("/:id", actualizar);
router.patch("/:id/estado", cambiarEstado);
router.patch("/:id", actualizar);
router.delete("/:id", eliminar);
router.get("/:id/servicios", listarServicios);
router.post("/:id/servicios", agregarServicio);
router.delete("/:id/servicios/:idServicio", quitarServicio);

export default router;
