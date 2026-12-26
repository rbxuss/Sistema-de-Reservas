import { createContext, useContext, useState, useCallback } from "react";
import "../styles/modules/aviso-notificacion.css";

const ToastContext = createContext();
const nombresClaseTipo = {
  success: "exito",
  error: "error",
  info: "informacion",
};

let id = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const add = useCallback((message, type = "success") => {
    const tid = ++id;
    setToasts((prev) => [...prev, { id: tid, message, type }]);

    // Los errores duran más, el resto menos
    const duracion = type === "error" ? 6000 : 5000;

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== tid));
    }, duracion);
  }, []);

  const dismiss = (toastId) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== toastId));
  };

  return (
    <ToastContext.Provider value={{ toast: add }}>
      {children}
      {toasts.length > 0 && (
        <div className="aviso-notificaciones" role="region" aria-label="Notificaciones">
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`aviso-notificacion is-${nombresClaseTipo[t.type] || t.type}`}
              role={t.type === "error" ? "alert" : "status"}
              aria-atomic="true"
            >
              <span className="aviso-notificacion-mensaje">{t.message}</span>
              <button className="aviso-notificacion-cerrar" type="button" onClick={() => dismiss(t.id)} aria-label="Cerrar notificación">
                <span className="aviso-notificacion-icono-cierre" aria-hidden="true">×</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
