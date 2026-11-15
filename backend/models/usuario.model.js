export const UsuarioModel = {
  table: "usuarios",
  primaryKey: "id_usuario",
  roles: ["cliente", "administrador"],
  publicFields: [
    "id_usuario",
    "nombre",
    "apellido",
    "email",
    "telefono",
    "rol",
    "fecha_registro",
  ],
  updatableFields: ["nombre", "apellido", "email", "telefono", "contrasena", "rol"],
  defaults: {
    rol: "cliente",
  },
  toPublic(row) {
    if (!row) return null;
    const publico = { ...row };
    delete publico.contrasena;
    return publico;
  },
};
