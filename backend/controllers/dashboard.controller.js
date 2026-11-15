import * as dashboardService from "../services/dashboard.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const resumen = asyncHandler(async (req, res) => {
  res.json({ data: await dashboardService.obtenerResumen() });
});
