import { Router } from "express";
import {
  actualizar,
  crear,
  eliminar,
  listar,
  login,
  obtener,
  registrar,
} from "../controllers/usuarios.controller.js";

const router = Router();

router.get("/", listar);
router.post("/registro", registrar);
router.post("/login", login);
router.get("/:id", obtener);
router.post("/", crear);
router.put("/:id", actualizar);
router.patch("/:id", actualizar);
router.delete("/:id", eliminar);

export default router;
