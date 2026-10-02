import React, { useState, memo } from 'react';
import MessageStatus from './MessageStatus';
import MessageActions from './MessageActions';
import { formatTime } from '../../utils/date';

export const MessageBubble = memo(({
  msg,
  isMe,
  grouped = false,
  onImageClick,
  onReactMessage,
  onDeleteForMe,
  onRecallMessage,
  onRetryMessage,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const isRecalled = msg.isRecalled;

  return (
    <div
      id={`msg-${msg._id || msg.clientTempId || msg.tempId}`}
      data-message-id={msg._id}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: isMe ? 'flex-end' : 'flex-start',
        position: 'relative',
        ...(grouped ? { marginTop: '2px' } : {}),
      }}
    >
      <div
        style={{
          position: 'relative',
          maxWidth: '75%',
          width: 'fit-content',
        }}
      >
        {/* Message Bubble: Hand-drawn Paper Note */}
        <div
          style={{
            padding: msg.media?.url ? '10px' : '12px 18px',
            borderRadius: isMe
              ? grouped
                ? '16px 4px 4px 16px'
                : '18px 18px 4px 18px'
              : grouped
              ? '4px 16px 16px 4px'
              : '18px 18px 18px 4px',
            backgroundColor: isRecalled
              ? 'var(--bg-subtle)'
              : isMe
              ? 'var(--msg-sent-bg)'
              : 'var(--msg-received-bg)',
            color: isRecalled
              ? 'var(--text-subtle)'
              : isMe
              ? 'var(--msg-sent-color)'
              : 'var(--msg-received-color)',
            border: isRecalled
              ? '2px dashed var(--border-color)'
              : isMe
              ? 'var(--msg-sent-border)'
              : 'var(--msg-received-border)',
            boxShadow: 'var(--shadow-sm)',
            fontSize: '1rem',
            fontFamily: 'var(--font-sketch)',
            fontWeight: 600,
            lineHeight: 1.45,
            wordBreak: 'break-word',
            position: 'relative',
            transform: isRecalled
              ? 'none'
              : isMe
              ? 'rotate(-0.6deg)'
              : 'rotate(0.6deg)',
            transition: 'transform 0.1s ease',
          }}
        >
          {isRecalled ? (
            <span style={{ fontStyle: 'italic', opacity: 0.85, fontWeight: 500 }}>
              ✏️ Tin nhắn đã được thu hồi
            </span>
          ) : (
            <>
              {msg.media?.url && (
                <img
                  src={msg.media.url}
                  alt="Attachment"
                  onClick={() => onImageClick && onImageClick(msg.media.url)}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '320px',
                    borderRadius: 'var(--radius-wobbly-sm)',
                    border: '2px solid var(--border-color)',
                    display: 'block',
                    marginBottom: msg.text ? '10px' : '0',
                    objectFit: 'cover',
                    cursor: 'pointer',
                    transition: 'opacity 0.2s ease',
                  }}
                  title="Bấm để xem ảnh phóng to toàn màn hình"
                />
              )}
              {msg.text && <p style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{msg.text}</p>}
            </>
          )}

          {/* Reactions Floating Badge */}
          {msg.reactions && msg.reactions.length > 0 && !isRecalled && (
            <div
              style={{
                position: 'absolute',
                bottom: '-12px',
                right: isMe ? '8px' : 'auto',
                left: isMe ? 'auto' : '8px',
                backgroundColor: 'var(--bg-surface)',
                borderRadius: 'var(--radius-wobbly-pill)',
                padding: '2px 8px',
                display: 'flex',
                alignItems: 'center',
                gap: '3px',
                border: '1.5px solid var(--border-color)',
                boxShadow: '1.5px 1.5px 0px var(--shadow-color)',
                fontSize: '0.85rem',
              }}
            >
              {Array.from(new Set(msg.reactions.map((r) => r.emoji))).map((emoji, idx) => (
                <span key={idx}>{emoji}</span>
              ))}
              {msg.reactions.length > 1 && (
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-main)', fontFamily: 'var(--font-sketch)' }}>
                  {msg.reactions.length}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Hover Quick Action Buttons */}
        {isHovered && !isRecalled && (
          <div
            style={{
              position: 'absolute',
              top: '-18px',
              right: isMe ? '4px' : 'auto',
              left: isMe ? 'auto' : '4px',
              zIndex: 20,
            }}
          >
            <MessageActions
              isMe={isMe}
              onReact={onReactMessage}
              onDeleteForMe={onDeleteForMe}
              onRecall={onRecallMessage}
            />
          </div>
        )}
      </div>

      {/* Timestamp & Read Status */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          fontSize: '0.75rem',
          color: 'var(--text-subtle)',
          marginTop: '4px',
          fontFamily: 'var(--font-sketch)',
          fontWeight: 700,
          opacity: grouped && !isHovered ? 0 : 1,
          height: grouped && !isHovered ? 0 : 'auto',
          overflow: 'hidden',
          transition: 'opacity 0.15s ease',
        }}
      >
        <span>{formatTime(msg.createdAt)}</span>
        {isMe && (
          <MessageStatus
            status={msg.status}
            isRead={msg.isRead}
            onRetry={() => onRetryMessage && onRetryMessage(msg._id || msg.clientTempId)}
          />
        )}
      </div>
    </div>
  );
});

export default MessageBubble;
