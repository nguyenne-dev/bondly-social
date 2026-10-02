import React, { useEffect } from 'react';
import { AlertCircle, AlertTriangle, X } from 'lucide-react';

export const ConfirmModal = ({
  isOpen,
  title = 'Xác nhận thao tác',
  message = 'Bạn có chắc chắn muốn thực hiện hành động này?',
  confirmText = 'Xác nhận',
  cancelText = 'Hủy bỏ',
  confirmType = 'danger',
  onConfirm,
  onClose,
}) => {
  // ESC listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="animate-fade-in"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(30, 30, 35, 0.65)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="sketch-card animate-bubble-pop"
        style={{
          width: '100%',
          maxWidth: '440px',
          padding: '28px',
          backgroundColor: 'var(--bg-surface)',
          borderRadius: 'var(--radius-wobbly-md)',
          border: '2.5px solid var(--border-color)',
          boxShadow: 'var(--shadow-xl)',
          position: 'relative',
        }}
      >
        {/* Washi Tape Accent */}
        <div className="sketch-tape"></div>

        {/* Header with Icon */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '18px' }}>
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: 'var(--radius-wobbly-sm)',
              backgroundColor: confirmType === 'danger' ? 'var(--danger-bg)' : 'var(--sketch-yellow)',
              color: confirmType === 'danger' ? 'var(--danger)' : 'var(--text-main)',
              border: '2px solid var(--border-color)',
              boxShadow: '2px 2px 0 var(--shadow-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {confirmType === 'danger' ? <AlertTriangle size={24} strokeWidth={2.5} /> : <AlertCircle size={24} strokeWidth={2.5} />}
          </div>

          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '6px', fontFamily: 'var(--font-heading)' }}>
              {title}
            </h3>
            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.5, fontFamily: 'var(--font-body)' }}>
              {message}
            </p>
          </div>

          <button onClick={onClose} className="btn-icon" style={{ width: '32px', height: '32px', flexShrink: 0 }} aria-label="Đóng">
            <X size={16} strokeWidth={2.5} />
          </button>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
          <button
            onClick={onClose}
            className="btn btn-secondary"
            style={{ height: '40px', padding: '0 18px', fontSize: '0.98rem' }}
          >
            {cancelText}
          </button>

          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="btn btn-primary"
            style={{
              height: '40px',
              padding: '0 20px',
              fontSize: '0.98rem',
              ...(confirmType === 'danger'
                ? {
                    backgroundColor: 'var(--danger)',
                    color: '#fff',
                  }
                : {}),
            }}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
