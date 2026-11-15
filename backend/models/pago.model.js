export const PagoModel = {
  table: "pagos",
  primaryKey: "id_pago",
  metodos: ["tarjeta", "efectivo", "transferencia"],
  estados: ["pendiente", "pagado", "fallido"],
  updatableFields: ["id_reserva", "monto", "metodo_pago", "estado"],
  defaults: {
    estado: "pendiente",
  },
};
