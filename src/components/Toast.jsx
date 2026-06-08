import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext();

let id = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const add = useCallback((message, type = "success") => {
    const tid = ++id;
    setToasts((prev) => [...prev, { id: tid, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== tid));
    }, 3500);
  }, []);

  return (
    <ToastContext.Provider value={{ toast: add }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[999] flex flex-col gap-3 max-w-sm">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`animate-slide-up px-5 py-3 rounded-xl shadow-2xl text-sm font-medium border backdrop-blur-md ${
              t.type === "success"
                ? "bg-green-900/80 border-green-500/30 text-green-300"
                : t.type === "error"
                ? "bg-red-900/80 border-red-500/30 text-red-300"
                : "bg-blue-900/80 border-blue-500/30 text-blue-300"
            }`}
          >
            {t.type === "success" && "✅ "}
            {t.type === "error" && "❌ "}
            {t.type === "info" && "ℹ️ "}
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
