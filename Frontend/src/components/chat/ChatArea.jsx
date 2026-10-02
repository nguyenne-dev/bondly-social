import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSocket } from '../../context/SocketContext';
import { UserPlus, Check, Ban } from 'lucide-react';
import { ImageViewerModal } from '../modals/ImageViewerModal';
import { ConfirmModal } from '../modals/ConfirmModal';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import ChatEmptyState from './ChatEmptyState';
import { extractPartner } from '../../utils/partner';
import { chatApi } from '../../api/chat.api';

export const ChatArea = ({
  conversation,
  messages,
  loadingMessages,
  loadingMore,
  hasMore,
  onLoadMoreMessages,
  onSendMessage,
  onRetryMessage,
  onRecallMessage,
  onDeleteMessageForMe,
  onReactMessage,
  onToggleProfile,
  onBack,
  isTyping,
  isFriend,
  incomingRequestId,
  sentRequestId,
  onSendFriendRequest,
  onAcceptFriendRequest,
  onRejectFriendRequest,
  onCancelFriendRequest,
  onMarkConversationAsRead,
}) => {
  const { user } = useAuth();
  const { isUserOnline, sendTypingSocket, sendStopTypingSocket, markAsReadSocket } = useSocket();
  const [viewerImage, setViewerImage] = useState(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  // Confirm Modal state
  const [confirmConfig, setConfirmConfig] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmText: '',
    cancelText: 'Hủy',
    confirmType: 'danger',
    onConfirm: () => {},
  });

  const messagesEndRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const prevScrollHeightRef = useRef(0);
  const [isAtBottom, setIsAtBottom] = useState(true);

  const partner = extractPartner(conversation, user);
  const partnerId = partner?._id || partner?.id;
  const isOnline = isUserOnline(partnerId);

  const scrollToBottom = useCallback((behavior = 'smooth') => {
    const container = scrollContainerRef.current;
    if (container) {
      if (behavior === 'smooth') {
        container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
      } else {
        container.scrollTop = container.scrollHeight;
      }
    }
    messagesEndRef.current?.scrollIntoView({ behavior });
  }, []);

  // Guard chống gọi load-more trùng nhiều lần khi scroll liên tục
  const topLoadingRef = useRef(false);
  useEffect(() => {
    if (!loadingMore) topLoadingRef.current = false;
  }, [loadingMore]);

  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const distanceToBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
    setIsAtBottom(distanceToBottom <= 120);

    // Auto-load older messages when scrolled near the top
    if (hasMore && !loadingMore && !topLoadingRef.current && container.scrollTop <= 150) {
      topLoadingRef.current = true;
      onLoadMoreMessages(conversation?._id);
    }
  }, [hasMore, loadingMore, onLoadMoreMessages, conversation?._id]);

  const currentUserId = (user?._id || user?.id)?.toString();
  const hasScrolledConvRef = useRef(null);
  const markReadTimerRef = useRef(null);
  const [isSessionMarkedRead, setIsSessionMarkedRead] = useState(false);

  // Reset scroll tracker và trạng thái đã đọc khi đổi cuộc trò chuyện
  useEffect(() => {
    hasScrolledConvRef.current = null;
    setIsSessionMarkedRead(false);
    if (markReadTimerRef.current) {
      clearTimeout(markReadTimerRef.current);
      markReadTimerRef.current = null;
    }
  }, [conversation?._id]);

  // 1. Cuộn thông minh khi mở cuộc hội thoại:
  // - Nếu có tin nhắn chưa đọc từ đối phương: cuộn đến vạch/tin cũ nhất chưa đọc
  // - Nếu đã đọc hết rồi: cuộn trọn vẹn xuống dưới cùng (kể cả đoạn chat rất dài)
  // - SAU ĐÓ: đánh dấu tất cả đã đọc
  useEffect(() => {
    if (!conversation?._id || loadingMessages) return;
    if (hasScrolledConvRef.current === conversation._id) return;
    if (messages.length === 0) {
      hasScrolledConvRef.current = conversation._id;
      return;
    }

    hasScrolledConvRef.current = conversation._id;

    const firstUnread = messages.find((m) => {
      const sId = (m.senderId?._id || m.senderId?.id || m.senderId)?.toString();
      return sId !== currentUserId && !m.isRead && !m.isRecalled;
    });

    const performInitialScroll = () => {
      const container = scrollContainerRef.current;
      if (!container) return;

      if (firstUnread) {
        const targetEl =
          document.getElementById('unread-messages-separator') ||
          document.getElementById(`msg-${firstUnread._id || firstUnread.tempId}`);
        if (targetEl) {
          container.scrollTop = Math.max(0, targetEl.offsetTop - 24);
          setIsAtBottom(false);
          return;
        }
      }

      // Đã đọc hết rồi -> cuộn xuống dưới cùng
      container.scrollTop = container.scrollHeight;
      messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
      setIsAtBottom(true);
    };

    // Chạy đa nhịp (rAF, 60ms, 180ms, 350ms) để đảm bảo cuộn tới đúng vị trí kể cả khi danh sách rất dài
    requestAnimationFrame(() => {
      performInitialScroll();
      setTimeout(performInitialScroll, 60);
      setTimeout(performInitialScroll, 180);
      setTimeout(performInitialScroll, 350);
    });

    // SAU ĐÓ ĐÁNH DẤU TẤT CẢ ĐÃ ĐỌC:
    // Đợi sau khi cuộn tới vị trí tin nhắn chưa đọc thành công,
    // tiến hành gửi socket/API đánh dấu đã đọc và xóa badge sidebar
    if (firstUnread) {
      markReadTimerRef.current = setTimeout(() => {
        markAsReadSocket(conversation._id);
        chatApi.markAsRead(conversation._id).catch(() => {});
        onMarkConversationAsRead?.(conversation._id);
        setIsSessionMarkedRead(true);
      }, 700);
    } else {
      // Nếu không có tin chưa đọc thì đồng bộ đã đọc ngay
      markAsReadSocket(conversation._id);
      chatApi.markAsRead(conversation._id).catch(() => {});
      onMarkConversationAsRead?.(conversation._id);
    }

    return () => {
      if (markReadTimerRef.current) {
        clearTimeout(markReadTimerRef.current);
      }
    };
  }, [conversation?._id, loadingMessages, messages, currentUserId, markAsReadSocket, onMarkConversationAsRead]);

  // 2. Lắng nghe khi có tin nhắn mới phát sinh (mình gửi hoặc người khác gửi đến)
  const prevMessagesLengthRef = useRef(messages.length);
  useEffect(() => {
    const isNew = messages.length > prevMessagesLengthRef.current;
    prevMessagesLengthRef.current = messages.length;

    if (!isNew || messages.length === 0) return;

    const latest = messages[messages.length - 1];
    const latestSenderId = (
      latest?.senderId?._id ||
      latest?.senderId?.id ||
      latest?.senderId
    )?.toString();
    const isMine =
      latest?.status === 'sending' ||
      latest?.tempId ||
      latestSenderId === currentUserId;

    // Nếu là tin nhắn của chính mình gửi -> BẮT BUỘC cuộn xuống đáy
    // Nếu là tin nhắn đối phương gửi tới -> tự động cuộn nếu đang ở gần đáy (isAtBottom)
    if (isMine || isAtBottom) {
      setIsAtBottom(true);
      requestAnimationFrame(() => {
        scrollToBottom('smooth');
        setTimeout(() => scrollToBottom('smooth'), 60);
      });
    }
  }, [messages, currentUserId, isAtBottom, scrollToBottom]);

  // Cuộn khi đối phương đang gõ phím nếu đang ở gần đáy
  useEffect(() => {
    if (isTyping && isAtBottom) {
      scrollToBottom('smooth');
    }
  }, [isTyping, isAtBottom, scrollToBottom]);

  // 3. Wrapper gửi tin nhắn: Luôn luôn cuộn xuống đáy ngay khi gửi tin
  const handleSendMessage = useCallback(
    (payload) => {
      onSendMessage?.(payload);
      setIsAtBottom(true);
      scrollToBottom('smooth');
      requestAnimationFrame(() => {
        scrollToBottom('smooth');
        setTimeout(() => scrollToBottom('smooth'), 60);
        setTimeout(() => scrollToBottom('smooth'), 180);
      });
    },
    [onSendMessage, scrollToBottom]
  );

  // Preserve scroll position when prepending older messages
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (loadingMore && container) {
      prevScrollHeightRef.current = container.scrollHeight;
    }
  }, [loadingMore]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!loadingMore && prevScrollHeightRef.current && container) {
      const heightDiff = container.scrollHeight - prevScrollHeightRef.current;
      container.scrollTop = heightDiff;
      prevScrollHeightRef.current = 0;
    }
  }, [loadingMore, messages]);

  const handleLoadMore = () => {
    onLoadMoreMessages(conversation?._id);
  };



  if (!conversation) {
    return <ChatEmptyState />;
  }

  return (
    <div className="chat-container">
      {/* 1. Chat Header */}
      <ChatHeader
        partner={partner}
        isOnline={isOnline}
        isTyping={isTyping}
        onBack={onBack}
        onAvatarClick={(avt) => {
          setViewerImage(avt);
          setIsViewerOpen(true);
        }}
        onToggleProfile={onToggleProfile}
      />

      {/* 1b. Trạng thái kết bạn (ẩn khi đã là bạn) */}
      {!isFriend && partnerId && (
        <div className="chat-friend-status-bar">
          {incomingRequestId ? (
            <>
              <span className="chat-friend-status-dot" style={{ color: 'var(--primary)' }}>🟡</span>
              <span className="chat-friend-status-text">
                {partner?.fullName || partner?.username} đã gửi lời mời kết bạn
              </span>
              <button
                className="btn btn-primary chat-friend-status-btn"
                onClick={() => onAcceptFriendRequest?.(incomingRequestId)}
              >
                <Check size={13} /> Xác nhận
              </button>
              <button
                className="btn btn-secondary chat-friend-status-btn"
                onClick={() => onRejectFriendRequest?.(incomingRequestId)}
              >
                <Ban size={13} /> Từ chối
              </button>
            </>
          ) : sentRequestId ? (
            <>
              <span className="chat-friend-status-dot" style={{ color: '#f59e0b' }}>🕐</span>
              <span className="chat-friend-status-text">Đã gửi lời mời kết bạn</span>
              <button
                className="btn btn-secondary chat-friend-status-btn"
                onClick={() => onCancelFriendRequest?.(sentRequestId)}
              >
                <Ban size={13} /> Hủy lời mời
              </button>
            </>
          ) : (
            <>
              <UserPlus size={14} className="chat-friend-status-dot" style={{ color: 'var(--primary)' }} />
              <span className="chat-friend-status-text">
                Chưa kết bạn — gửi lời mời để trò chuyện lâu dài
              </span>
              <button
                className="btn btn-primary chat-friend-status-btn"
                onClick={() => onSendFriendRequest?.(partnerId)}
              >
                <UserPlus size={13} /> Kết bạn
              </button>
            </>
          )}
        </div>
      )}

      {/* 2. Messages List & Typing Indicator */}
      <MessageList
        messages={messages}
        loadingMessages={loadingMessages}
        loadingMore={loadingMore}
        hasMore={hasMore}
        onLoadMoreMessages={handleLoadMore}
        user={user}
        partner={partner}
        partnerId={partnerId}
        conversationId={conversation?._id}
        isOnline={isOnline}
        isTyping={isTyping}
        isSessionMarkedRead={isSessionMarkedRead}
        messagesEndRef={messagesEndRef}
        scrollContainerRef={scrollContainerRef}
        handleScroll={handleScroll}
        isAtBottom={isAtBottom}
        onScrollToBottom={() => scrollToBottom('smooth')}
        onImageClick={(url) => {
          setViewerImage(url);
          setIsViewerOpen(true);
        }}
        onReactMessage={onReactMessage}
        onDeleteMessageForMe={onDeleteMessageForMe}
        onRecallMessage={onRecallMessage}
        onRetryMessage={onRetryMessage}
        setConfirmConfig={setConfirmConfig}
      />

      {/* 3. Input Area */}
      <ChatInput
        onSendMessage={handleSendMessage}
        partnerId={partnerId}
        conversationId={conversation?._id}
        sendTypingSocket={sendTypingSocket}
        sendStopTypingSocket={sendStopTypingSocket}
      />

      {/* Fullscreen Image Viewer Modal */}
      <ImageViewerModal
        isOpen={isViewerOpen}
        imageUrl={viewerImage}
        altText="Ảnh chi tiết"
        onClose={() => setIsViewerOpen(false)}
      />

      {/* Confirmation Modal for Delete & Recall */}
      <ConfirmModal
        isOpen={confirmConfig.isOpen}
        title={confirmConfig.title}
        message={confirmConfig.message}
        confirmText={confirmConfig.confirmText}
        cancelText={confirmConfig.cancelText}
        confirmType={confirmConfig.confirmType}
        onConfirm={confirmConfig.onConfirm}
        onClose={() => setConfirmConfig((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
};

export default ChatArea;
