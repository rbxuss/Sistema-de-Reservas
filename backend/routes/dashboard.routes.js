import { Router } from "express";
import { resumen } from "../controllers/dashboard.controller.js";

const router = Router();

router.get("/", resumen);

export default router;
