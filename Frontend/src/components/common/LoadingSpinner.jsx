import React from 'react';
import { Loader2, Sparkles, PenTool } from 'lucide-react';

export const LoadingSpinner = ({ size = 28, message = 'Đang phác thảo dữ liệu...' }) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        padding: '32px',
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-sketch)',
      }}
    >
      <div style={{ position: 'relative', width: size + 8, height: size + 8 }}>
        <Loader2 size={size + 8} className="animate-spin" color="var(--primary)" strokeWidth={2.5} />
      </div>
      {message && <p style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)' }}>{message}</p>}
    </div>
  );
};

export default LoadingSpinner;
