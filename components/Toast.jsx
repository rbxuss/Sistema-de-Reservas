import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext();

let id = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const add = useCallback((message, type = "success") => {
    const tid = ++id;
    setToasts((prev) => [...prev, { id: tid, message, type }]);
    if (type !== "error") {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== tid));
      }, 6000);
    }
  }, []);

  const dismiss = (toastId) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== toastId));
  };

  return (
    <ToastContext.Provider value={{ toast: add }}>
      {children}
      {toasts.length > 0 && (
        <div className="position-fixed position-bottom-6 position-right-6 layer-999 layout-flex layout-column layout-gap-3 content-width-sm" role="region" aria-label="Notificaciones">
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`toast-notification toast-notification--${t.type}`}
              role={t.type === "error" ? "alert" : "status"}
              aria-atomic="true"
            >
              <span>{t.message}</span>
              <button type="button" onClick={() => dismiss(t.id)} aria-label="Cerrar notificación">
                <span aria-hidden="true">×</span>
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
