import { Router } from "express";
import {
  actualizar,
  crear,
  eliminar,
  listar,
  login,
  obtener,
  registrar,
  sesion,
} from "../controllers/usuarios.controller.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.get("/", listar);
router.post("/registro", registrar);
router.post("/login", login);
router.get("/sesion", requireAuth, sesion);
router.get("/:id", obtener);
router.post("/", crear);
router.put("/:id", actualizar);
router.patch("/:id", actualizar);
router.delete("/:id", eliminar);

export default router;
