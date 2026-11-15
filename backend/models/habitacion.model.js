export const HabitacionModel = {
  table: "habitaciones",
  primaryKey: "id_habitacion",
  tipos: ["individual", "doble", "suite", "familiar"],
  estados: ["disponible", "ocupada", "mantenimiento"],
  updatableFields: [
    "numero_habitacion",
    "tipo",
    "descripcion",
    "precio_noche",
    "estado",
    "capacidad",
  ],
  defaults: {
    estado: "disponible",
  },
};
