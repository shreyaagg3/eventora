import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { useEventora } from '../context/EventoraContext';

export default function Toast() {
  const { toast, setToast } = useEventora();
  if (!toast) return null;

  return (
    <div className="toast" role="status">
      {toast.type === 'info' ? (
        <Info size={18} color="#c6a662" />
      ) : (
        <CheckCircle2 size={18} color="#86efac" />
      )}
      <span style={{ flex: 1 }}>{toast.message}</span>
      <button
        onClick={() => setToast(null)}
        style={{ background: 'none', border: 'none', color: '#b7b0a4', cursor: 'pointer', padding: 2 }}
        aria-label="Dismiss notification"
      >
        <X size={15} />
      </button>
    </div>
  );
}
