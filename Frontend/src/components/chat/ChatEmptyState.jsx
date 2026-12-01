import React from 'react';
import { MessageSquare } from 'lucide-react';

export const ChatEmptyState = () => {
  return (
    <div className="chat-empty-state-wrapper">
      <div className="chat-empty-state-icon-box">
        <MessageSquare size={28} strokeWidth={2} />
      </div>
      <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '8px' }}>
        Chọn một cuộc trò chuyện
      </h3>
      <p style={{ maxWidth: '380px', fontSize: '0.94rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
        Chọn bạn bè từ danh sách bên trái hoặc tìm kiếm người dùng mới để bắt đầu nhắn tin.
      </p>
    </div>
  );
};

export default ChatEmptyState;
