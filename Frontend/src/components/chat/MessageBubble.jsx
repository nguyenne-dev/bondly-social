import React, { useState, memo } from 'react';
import MessageStatus from './MessageStatus';
import MessageActions from './MessageActions';
import { formatTime } from '../../utils/date';

export const MessageBubble = memo(({
  msg,
  isMe,
  grouped = false,
  onImageClick,
  onMediaLoad,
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
        {/* Message Bubble */}
        <div
          style={{
            padding: msg.media?.url ? '8px' : '10px 14px',
            borderRadius: isMe
              ? grouped
                ? '14px 4px 4px 14px'
                : '16px 16px 4px 16px'
              : grouped
              ? '4px 14px 14px 4px'
              : '16px 16px 16px 4px',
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
              ? '1px dashed var(--border-color)'
              : isMe
              ? 'var(--msg-sent-border)'
              : 'var(--msg-received-border)',
            boxShadow: isRecalled ? 'none' : 'var(--shadow-sm)',
            fontSize: '0.94rem',
            fontFamily: 'var(--font-body)',
            fontWeight: 400,
            lineHeight: 1.48,
            wordBreak: 'break-word',
            position: 'relative',
          }}
        >
          {isRecalled ? (
            <span style={{ fontStyle: 'italic', opacity: 0.85, fontSize: '0.88rem' }}>
              Tin nhắn đã được thu hồi
            </span>
          ) : (
            <>
              {msg.media?.url && (
                <img
                  src={msg.media.url}
                  alt="Attachment"
                  onLoad={onMediaLoad}
                  onClick={() => onImageClick && onImageClick(msg.media.url)}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '320px',
                    borderRadius: '10px',
                    display: 'block',
                    marginBottom: msg.text ? '8px' : '0',
                    objectFit: 'cover',
                    cursor: 'pointer',
                    transition: 'opacity 0.15s ease',
                  }}
                  title="Xem ảnh phóng to"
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
                borderRadius: '9999px',
                padding: '2px 7px',
                display: 'flex',
                alignItems: 'center',
                gap: '3px',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)',
                fontSize: '0.8rem',
              }}
            >
              {Array.from(new Set(msg.reactions.map((r) => r.emoji))).map((emoji, idx) => (
                <span key={idx}>{emoji}</span>
              ))}
              {msg.reactions.length > 1 && (
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-main)' }}>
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
          fontSize: '0.72rem',
          color: 'var(--text-subtle)',
          marginTop: msg.reactions?.length > 0 && !isRecalled ? '12px' : '4px',
          fontVariantNumeric: 'tabular-nums',
          fontWeight: 500,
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
            onRetry={() => onRetryMessage && onRetryMessage(msg)}
          />
        )}
      </div>
    </div>
  );
});

export default MessageBubble;
