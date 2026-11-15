import * as dashboardRepository from "../repositories/dashboard.repository.js";

export async function obtenerResumen() {
  return dashboardRepository.getResumen();
}
