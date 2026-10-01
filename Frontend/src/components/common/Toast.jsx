import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef(new Map());

  // Cleanup all pending timers on unmount
  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timerId) => clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  const addToast = useCallback((message, type = 'info', duration = 3500) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);

    const timerId = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
      timersRef.current.delete(id);
    }, duration);

    timersRef.current.set(id, timerId);
  }, []);

  const removeToast = (id) => {
    if (timersRef.current.has(id)) {
      clearTimeout(timersRef.current.get(id));
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div
        style={{
          position: 'fixed',
          top: '24px',
          right: '24px',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          pointerEvents: 'none',
        }}
      >
        {toasts.map((toast, idx) => {
          const rotation = idx % 2 === 0 ? '-1deg' : '1.5deg';
          return (
            <div
              key={toast.id}
              className="animate-bubble-pop"
              style={{
                pointerEvents: 'auto',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 18px',
                borderRadius: 'var(--radius-wobbly-sm)',
                backgroundColor:
                  toast.type === 'success'
                    ? 'var(--sketch-yellow)'
                    : toast.type === 'error'
                    ? 'var(--danger-bg)'
                    : 'var(--bg-surface)',
                color: 'var(--text-main)',
                boxShadow: 'var(--shadow-md)',
                border: '2px solid var(--border-color)',
                minWidth: '280px',
                maxWidth: '420px',
                fontFamily: 'var(--font-sketch)',
                fontSize: '1.05rem',
                fontWeight: 700,
                transform: `rotate(${rotation})`,
                transition: 'transform 0.1s ease',
              }}
            >
              {toast.type === 'success' && <CheckCircle2 size={20} color="var(--online)" strokeWidth={2.5} />}
              {toast.type === 'error' && <AlertCircle size={20} color="var(--danger)" strokeWidth={2.5} />}
              {toast.type === 'info' && <Info size={20} color="var(--primary)" strokeWidth={2.5} />}
              <span style={{ flex: 1, lineHeight: 1.35 }}>{toast.message}</span>
              <button
                onClick={() => removeToast(toast.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-main)',
                  cursor: 'pointer',
                  display: 'flex',
                  padding: '2px',
                }}
                aria-label="Đóng thông báo"
              >
                <X size={16} strokeWidth={2.5} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export default ToastProvider;
