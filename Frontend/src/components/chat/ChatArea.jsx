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
  const scrolledConvIdRef = useRef(null);
  const markReadTimerRef = useRef(null);
  const [isSessionMarkedRead, setIsSessionMarkedRead] = useState(false);

  // Reset scroll tracker và trạng thái đã đọc khi đổi cuộc trò chuyện
  useEffect(() => {
    scrolledConvIdRef.current = null;
    setIsSessionMarkedRead(false);
    if (markReadTimerRef.current) {
      clearTimeout(markReadTimerRef.current);
      markReadTimerRef.current = null;
    }
  }, [conversation?._id]);

  // 1. Cuộn thông minh khi mở cuộc hội thoại:
  // - Nếu có tin nhắn chưa đọc: cuộn vạch "- - - - - Chưa đọc - - - -" ra CHÍNH GIỮA màn hình (như Facebook)
  // - Nếu đã đọc hết: kéo kệch xuống dưới cùng màn hình (tin nhắn mới nhất)
  // - Đồng thời đánh dấu tất cả đã đọc (mark as read all)
  useEffect(() => {
    const convId = conversation?._id;
    if (!convId) return;

    // Đang tải dữ liệu tin nhắn -> CHỜ, không được đánh dấu đã cuộn
    if (loadingMessages) return;

    // Đã hoàn thành cuộn cho hội thoại này rồi -> không làm lại
    if (scrolledConvIdRef.current === convId) return;

    // Nếu hội thoại hoàn toàn chưa có tin nhắn nào
    if (messages.length === 0) {
      scrolledConvIdRef.current = convId;
      markAsReadSocket(convId);
      chatApi.markAsRead(convId).catch(() => {});
      onMarkConversationAsRead?.(convId);
      return;
    }

    // Đảm bảo tin nhắn trong state thực sự thuộc về cuộc hội thoại hiện tại
    const firstMsgConvId = (messages[0]?.conversationId?._id || messages[0]?.conversationId)?.toString();
    if (firstMsgConvId && firstMsgConvId !== convId.toString()) {
      return; // Tin nhắn còn lưu của hội thoại cũ, chờ tin nhắn mới tải xong
    }

    // Đánh dấu đã bắt đầu cuộn cho hội thoại này
    scrolledConvIdRef.current = convId;

    // Tìm tin nhắn chưa đọc đầu tiên (cũ nhất) của đối phương
    const firstUnread = messages.find((m) => {
      const sId = (m.senderId?._id || m.senderId?.id || m.senderId)?.toString();
      return sId !== currentUserId && !m.isRead && !m.isRecalled;
    });

    if (firstUnread) {
      // CÓ TIN CHƯA ĐỌC: Đưa dòng tin số 1 và vạch "Chưa đọc" ra CHÍNH GIỮA màn hình
      const scrollToUnreadCenter = () => {
        const container = scrollContainerRef.current;
        if (!container) return;

        const targetEl =
          document.getElementById('unread-messages-separator') ||
          document.getElementById(`msg-${firstUnread._id || firstUnread.tempId}`);

        if (targetEl) {
          const containerHeight = container.clientHeight;
          const targetTop = targetEl.offsetTop;
          const targetHeight = targetEl.offsetHeight || 32;
          container.scrollTop = Math.max(0, targetTop - (containerHeight / 2) + (targetHeight / 2));
          targetEl.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'auto' });
          setIsAtBottom(false);
        }
      };

      requestAnimationFrame(scrollToUnreadCenter);
      setTimeout(scrollToUnreadCenter, 50);
      setTimeout(scrollToUnreadCenter, 150);
      setTimeout(scrollToUnreadCenter, 300);

      // SAU ĐÓ: Đánh dấu tất cả đã đọc sau 500ms
      markReadTimerRef.current = setTimeout(() => {
        markAsReadSocket(convId);
        chatApi.markAsRead(convId).catch(() => {});
        onMarkConversationAsRead?.(convId);
        setIsSessionMarkedRead(true);
      }, 500);
    } else {
      // ĐÃ ĐỌC HẾT RỒI: Kéo kệch xuống dưới cùng màn hình (tin mới nhất)
      const scrollToAbsoluteBottom = () => {
        const container = scrollContainerRef.current;
        if (!container) return;
        container.scrollTop = container.scrollHeight;
        messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
        setIsAtBottom(true);
      };

      requestAnimationFrame(scrollToAbsoluteBottom);
      setTimeout(scrollToAbsoluteBottom, 50);
      setTimeout(scrollToAbsoluteBottom, 150);
      setTimeout(scrollToAbsoluteBottom, 300);
      setTimeout(scrollToAbsoluteBottom, 500);

      // Đồng bộ đánh dấu đã đọc để dọn dẹp số unread trên sidebar nếu có
      markAsReadSocket(convId);
      chatApi.markAsRead(convId).catch(() => {});
      onMarkConversationAsRead?.(convId);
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
