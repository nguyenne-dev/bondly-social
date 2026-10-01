import React from 'react';
import { PenTool } from 'lucide-react';

export const ChatEmptyState = () => {
  return (
    <div className="chat-empty-state-wrapper">
      <div className="chat-empty-state-icon-box">
        <PenTool size={36} strokeWidth={2.5} />
      </div>
      <h3 style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--text-main)', marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
        Chào mừng đến với <span className="sketch-highlight">Bondly Sketchbook</span>
      </h3>
      <p style={{ maxWidth: '440px', fontSize: '1.05rem', lineHeight: 1.6, fontFamily: 'var(--font-sketch)', color: 'var(--text-muted)' }}>
        Chọn một trang sổ từ danh bạ bên trái hoặc tìm kiếm bạn bè mới để bắt đầu cuộc trò chuyện vẽ tay tức thì.
      </p>
    </div>
  );
};

export default ChatEmptyState;
