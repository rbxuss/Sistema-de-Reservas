import "../styles/modules/esqueleto.css";

export function SkeletonCard() {
  return (
    <div className="esqueleto-tarjeta">
      <div className="esqueleto-tarjeta-imagen" />
      <div className="esqueleto-tarjeta-contenido">
        <div className="esqueleto-tarjeta-titulo" />
        <div className="esqueleto-tarjeta-descripcion" />
        <div className="esqueleto-tarjeta-detalle" />
        <div className="esqueleto-tarjeta-accion" />
      </div>
    </div>
  );
}

export function SkeletonTable({ rows = 4 }) {
  return (
    <div className="esqueleto-tabla">
      <div className="esqueleto-tabla-encabezado" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="esqueleto-tabla-fila">
          <div className="esqueleto-tabla-celda-corta" />
          <div className="esqueleto-tabla-celda-media" />
          <div className="esqueleto-tabla-celda-larga" />
          <div className="esqueleto-tabla-celda-accion" />
        </div>
      ))}
    </div>
  );
}
