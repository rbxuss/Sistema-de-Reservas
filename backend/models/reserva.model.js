export const ReservaModel = {
  table: "reservas",
  primaryKey: "id_reserva",
  estados: ["pendiente", "confirmada", "cancelada", "finalizada"],
  estadosActivos: ["pendiente", "confirmada"],
  updatableFields: [
    "id_usuario",
    "id_habitacion",
    "fecha_inicio",
    "fecha_fin",
    "estado",
  ],
  defaults: {
    estado: "pendiente",
  },
};
