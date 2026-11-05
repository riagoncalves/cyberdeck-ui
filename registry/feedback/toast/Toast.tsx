'use client';

import { createContext, useCallback, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import './toast.css';

interface Toast {
  id: number;
  message: string;
}

const ToastContext = createContext<((message: string) => void) | null>(null);

let nextId = 0;

/** Wrap your app (or a section) once; then call useToast() anywhere inside. */
export function ToastProvider({ children, duration = 4000 }: { children: ReactNode; duration?: number }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const show = useCallback((message: string) => {
    const id = nextId++;
    setToasts((current) => [...current, { id, message }]);
    setTimeout(() => dismiss(id), duration);
  }, [dismiss, duration]);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className='cy-toast-region' aria-live='polite'>
        {toasts.map((toast) => (
          <div key={toast.id} className='cy-toast'>
            <span className='cy-toast__tag'>[OK]</span>
            <span>{toast.message}</span>
            <button type='button' className='cy-toast__close' aria-label='Dismiss' onClick={() => dismiss(toast.id)}>✕</button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const show = useContext(ToastContext);
  if (!show) throw new Error('useToast must be used inside <ToastProvider>');
  return show;
}
