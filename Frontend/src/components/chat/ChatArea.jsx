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
  const prevScrollTopRef = useRef(0);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const isAtBottomRef = useRef(true);
  const scrollTimersRef = useRef([]);
  const programmaticScrollTimerRef = useRef(null);
  const isProgrammaticScrollRef = useRef(false);
  const initialScrollSettledRef = useRef(false);
  const scrollTargetModeRef = useRef('bottom');
  const userScrolledUpRef = useRef(false);

  const partner = extractPartner(conversation, user);
  const partnerId = partner?._id || partner?.id;
  const isOnline = isUserOnline(partnerId);

  const clearScrollTimers = useCallback(() => {
    scrollTimersRef.current.forEach((id) => clearTimeout(id));
    scrollTimersRef.current = [];
  }, []);

  const beginProgrammaticScroll = useCallback((durationMs = 150, mode = 'bottom') => {
    isProgrammaticScrollRef.current = true;
    scrollTargetModeRef.current = mode;
    if (programmaticScrollTimerRef.current) {
      clearTimeout(programmaticScrollTimerRef.current);
    }
    programmaticScrollTimerRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
      programmaticScrollTimerRef.current = null;
    }, durationMs);
  }, []);

  const scheduleScrollTask = useCallback((fn, delayMs) => {
    const id = setTimeout(fn, delayMs);
    scrollTimersRef.current.push(id);
    return id;
  }, []);

  const updateIsAtBottom = useCallback((value) => {
    isAtBottomRef.current = value;
    setIsAtBottom(value);
  }, []);

  const handleUserScrollIntent = useCallback(() => {
    isProgrammaticScrollRef.current = false;
    scrollTargetModeRef.current = null;
    initialScrollSettledRef.current = true;
    if (programmaticScrollTimerRef.current) {
      clearTimeout(programmaticScrollTimerRef.current);
      programmaticScrollTimerRef.current = null;
    }
    clearScrollTimers();
  }, [clearScrollTimers]);

  const getMessageIdentity = (msg) =>
    msg?.clientKey || msg?._id || msg?.tempId || null;

  const scrollToBottom = useCallback(
    (behavior = 'smooth') => {
      const container = scrollContainerRef.current;
      if (!container) return;
      userScrolledUpRef.current = false;
      const targetTop = Math.max(0, container.scrollHeight - container.clientHeight);
      if (behavior === 'smooth') {
        beginProgrammaticScroll(700, 'bottom');
        container.scrollTo({ top: targetTop, behavior: 'smooth' });
        scheduleScrollTask(() => {
          if (!userScrolledUpRef.current && scrollTargetModeRef.current === 'bottom') {
            const el = scrollContainerRef.current;
            if (el) {
              beginProgrammaticScroll(120, 'bottom');
              el.scrollTop = Math.max(0, el.scrollHeight - el.clientHeight);
              updateIsAtBottom(true);
            }
          }
        }, 560);
      } else {
        beginProgrammaticScroll(120, 'bottom');
        container.scrollTop = targetTop;
      }
      updateIsAtBottom(true);
    },
    [beginProgrammaticScroll, scheduleScrollTask, updateIsAtBottom]
  );

  // Guard chống gọi load-more trùng nhiều lần khi scroll liên tục
  const topLoadingRef = useRef(false);
  useEffect(() => {
    if (!loadingMore) topLoadingRef.current = false;
  }, [loadingMore]);

  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const distanceToBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;

    if (isProgrammaticScrollRef.current) {
      if (scrollTargetModeRef.current === 'bottom' && distanceToBottom <= 8) {
        updateIsAtBottom(true);
      }
      return;
    }

    const atBottom = distanceToBottom <= 120;
    userScrolledUpRef.current = !atBottom;
    if (!atBottom) {
      scrollTargetModeRef.current = null;
    } else {
      scrollTargetModeRef.current = 'bottom';
    }
    updateIsAtBottom(atBottom);

    // Chỉ auto-load tin cũ khi đã ổn định cuộn ban đầu và người dùng thực sự kéo lên đỉnh
    if (
      initialScrollSettledRef.current &&
      scrolledConvIdRef.current === conversation?._id &&
      hasMore &&
      !loadingMore &&
      !topLoadingRef.current &&
      container.scrollTop <= 150
    ) {
      topLoadingRef.current = true;
      onLoadMoreMessages(conversation?._id);
    }
  }, [hasMore, loadingMore, onLoadMoreMessages, conversation?._id, updateIsAtBottom]);

  const currentUserId = (user?._id || user?.id)?.toString();
  const scrolledConvIdRef = useRef(null);
  const lastTailMsgKeyRef = useRef(null);
  const markReadTimerRef = useRef(null);
  const [isSessionMarkedRead, setIsSessionMarkedRead] = useState(false);

  // Cleanup toàn bộ timer khi unmount
  useEffect(() => {
    return () => {
      clearScrollTimers();
      if (programmaticScrollTimerRef.current) {
        clearTimeout(programmaticScrollTimerRef.current);
      }
      if (markReadTimerRef.current) {
        clearTimeout(markReadTimerRef.current);
      }
    };
  }, [clearScrollTimers]);

  // Reset scroll tracker và trạng thái đã đọc khi đổi cuộc trò chuyện
  useEffect(() => {
    clearScrollTimers();
    if (programmaticScrollTimerRef.current) {
      clearTimeout(programmaticScrollTimerRef.current);
      programmaticScrollTimerRef.current = null;
    }
    isProgrammaticScrollRef.current = false;
    initialScrollSettledRef.current = false;
    scrollTargetModeRef.current = 'bottom';
    scrolledConvIdRef.current = null;
    lastTailMsgKeyRef.current = null;
    prevScrollHeightRef.current = 0;
    prevScrollTopRef.current = 0;
    topLoadingRef.current = false;
    userScrolledUpRef.current = false;
    updateIsAtBottom(true);
    setIsSessionMarkedRead(false);
    if (markReadTimerRef.current) {
      clearTimeout(markReadTimerRef.current);
      markReadTimerRef.current = null;
    }
  }, [conversation?._id, clearScrollTimers, updateIsAtBottom]);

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
      initialScrollSettledRef.current = true;
      lastTailMsgKeyRef.current = null;
      updateIsAtBottom(true);
      if (!convId.toString().startsWith('draft_')) {
        markAsReadSocket(convId);
        chatApi.markAsRead(convId).catch(() => {});
        onMarkConversationAsRead?.(convId);
      }
      return;
    }

    // Đảm bảo tin nhắn trong state thực sự thuộc về cuộc hội thoại hiện tại
    const firstMsgConvId = (messages[0]?.conversationId?._id || messages[0]?.conversationId)?.toString();
    if (firstMsgConvId && firstMsgConvId !== convId.toString()) {
      return; // Tin nhắn còn lưu của hội thoại cũ, chờ tin nhắn mới tải xong
    }

    // Đánh dấu đã bắt đầu cuộn cho hội thoại này & ghi nhận tin cuối hiện tại
    scrolledConvIdRef.current = convId;
    lastTailMsgKeyRef.current = getMessageIdentity(messages[messages.length - 1]);

    // Tìm tin nhắn chưa đọc đầu tiên (cũ nhất) của đối phương
    const firstUnread = messages.find((m) => {
      const sId = (m.senderId?._id || m.senderId?.id || m.senderId)?.toString();
      return sId !== currentUserId && !m.isRead && !m.isRecalled && !m.deletedAll;
    });

    if (firstUnread) {
      // CÓ TIN CHƯA ĐỌC: Đưa dòng tin số 1 và vạch "Chưa đọc" ra CHÍNH GIỮA màn hình
      const scrollToUnreadCenter = () => {
        if (userScrolledUpRef.current || scrolledConvIdRef.current !== convId) return;
        const container = scrollContainerRef.current;
        if (!container) return;

        const targetEl =
          document.getElementById('unread-messages-separator') ||
          document.getElementById(`msg-${firstUnread._id || firstUnread.tempId}`);

        if (targetEl) {
          beginProgrammaticScroll(120, 'unread');
          const containerRect = container.getBoundingClientRect();
          const targetRect = targetEl.getBoundingClientRect();
          const relativeOffset =
            container.scrollTop +
            (targetRect.top - containerRect.top) -
            (container.clientHeight - targetRect.height) / 2;
          container.scrollTop = Math.max(0, relativeOffset);
          initialScrollSettledRef.current = true;

          const distanceToBottom =
            container.scrollHeight - container.scrollTop - container.clientHeight;
          updateIsAtBottom(distanceToBottom <= 120);
        }
      };

      const rafId = requestAnimationFrame(scrollToUnreadCenter);
      scheduleScrollTask(scrollToUnreadCenter, 50);
      scheduleScrollTask(scrollToUnreadCenter, 150);
      scheduleScrollTask(scrollToUnreadCenter, 300);

      // Đánh dấu đã đọc ngay trên server/socket & chuyển badge "Chưa đọc -> Đã đọc" sau 600ms
      if (!convId.toString().startsWith('draft_')) {
        markAsReadSocket(convId);
        chatApi.markAsRead(convId).catch(() => {});
        onMarkConversationAsRead?.(convId);
      }
      markReadTimerRef.current = setTimeout(() => {
        setIsSessionMarkedRead(true);
      }, 600);

      return () => {
        cancelAnimationFrame(rafId);
        clearScrollTimers();
      };
    }

    // ĐÃ ĐỌC HẾT RỒI: Kéo kệch xuống dưới cùng màn hình (tin mới nhất)
    const scrollToAbsoluteBottom = () => {
      if (userScrolledUpRef.current || scrolledConvIdRef.current !== convId) return;
      scrollToBottom('auto');
      initialScrollSettledRef.current = true;
    };

    const rafId = requestAnimationFrame(scrollToAbsoluteBottom);
    scheduleScrollTask(scrollToAbsoluteBottom, 50);
    scheduleScrollTask(scrollToAbsoluteBottom, 160);
    scheduleScrollTask(scrollToAbsoluteBottom, 320);

    // Đồng bộ đánh dấu đã đọc để dọn dẹp số unread trên sidebar nếu có
    markAsReadSocket(convId);
    chatApi.markAsRead(convId).catch(() => {});
    onMarkConversationAsRead?.(convId);

    return () => {
      cancelAnimationFrame(rafId);
      clearScrollTimers();
    };
  }, [
    conversation?._id,
    loadingMessages,
    messages,
    currentUserId,
    markAsReadSocket,
    onMarkConversationAsRead,
    scrollToBottom,
    beginProgrammaticScroll,
    scheduleScrollTask,
    clearScrollTimers,
    updateIsAtBottom,
  ]);

  // 2. Lắng nghe khi có tin nhắn mới phát sinh ở cuối danh sách (không kích hoạt khi prepend tin cũ)
  useEffect(() => {
    const convId = conversation?._id;
    if (!convId || loadingMessages || messages.length === 0) return;

    // Chờ Effect #1 khởi tạo xong cuộc hội thoại hiện tại
    if (scrolledConvIdRef.current !== convId) return;

    const latest = messages[messages.length - 1];
    const latestKey = getMessageIdentity(latest);
    if (!latestKey || latestKey === lastTailMsgKeyRef.current) return;

    lastTailMsgKeyRef.current = latestKey;

    const latestSenderId = (
      latest?.senderId?._id ||
      latest?.senderId?.id ||
      latest?.senderId
    )?.toString();
    const isMine =
      latest?.status === 'sending' ||
      Boolean(latest?.tempId) ||
      latestSenderId === currentUserId;

    // Nếu là tin nhắn của chính mình gửi -> BẮT BUỘC cuộn xuống đáy
    // Nếu là tin nhắn đối phương gửi tới -> tự động cuộn nếu đang ở gần đáy
    if (isMine || isAtBottomRef.current) {
      updateIsAtBottom(true);
      const rafId = requestAnimationFrame(() => {
        scrollToBottom('smooth');
        scheduleScrollTask(() => {
          if (isAtBottomRef.current) scrollToBottom('smooth');
        }, 80);
      });
      return () => cancelAnimationFrame(rafId);
    }
  }, [
    conversation?._id,
    loadingMessages,
    messages,
    currentUserId,
    scrollToBottom,
    scheduleScrollTask,
    updateIsAtBottom,
  ]);

  // Cuộn khi đối phương đang gõ phím nếu đang ở gần đáy
  useEffect(() => {
    if (isTyping && isAtBottomRef.current) {
      scrollToBottom('smooth');
    }
  }, [isTyping, scrollToBottom]);

  // Giữ neo đáy khi vùng cuộn thay đổi kích thước (resize cửa sổ / font / bubble co giãn)
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    const ro = new ResizeObserver(() => {
      if (
        (isAtBottomRef.current || scrollTargetModeRef.current === 'bottom') &&
        !userScrolledUpRef.current &&
        !loadingMore &&
        scrolledConvIdRef.current === conversation?._id
      ) {
        beginProgrammaticScroll(120, 'bottom');
        container.scrollTop = Math.max(0, container.scrollHeight - container.clientHeight);
        updateIsAtBottom(true);
      }
    });

    ro.observe(container);
    return () => ro.disconnect();
  }, [conversation?._id, loadingMore, beginProgrammaticScroll, updateIsAtBottom]);

  // Re-pin bottom khi ảnh trong bubble tải xong làm thay đổi chiều cao
  const handleMediaLoad = useCallback(() => {
    if (
      (isAtBottomRef.current || scrollTargetModeRef.current === 'bottom') &&
      !userScrolledUpRef.current &&
      scrolledConvIdRef.current === conversation?._id
    ) {
      requestAnimationFrame(() => {
        if (
          (isAtBottomRef.current || scrollTargetModeRef.current === 'bottom') &&
          !userScrolledUpRef.current
        ) {
          scrollToBottom('auto');
        }
      });
    }
  }, [conversation?._id, scrollToBottom]);

  // 3. Wrapper gửi tin nhắn: Luôn luôn cuộn xuống đáy ngay khi gửi tin
  const handleSendMessage = useCallback(
    (payload) => {
      onSendMessage?.(payload);
      clearScrollTimers();
      updateIsAtBottom(true);
      requestAnimationFrame(() => {
        scrollToBottom('smooth');
        scheduleScrollTask(() => scrollToBottom('smooth'), 80);
      });
    },
    [onSendMessage, scrollToBottom, clearScrollTimers, scheduleScrollTask, updateIsAtBottom]
  );

  // Preserve scroll position when prepending older messages
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (loadingMore && container) {
      prevScrollHeightRef.current = container.scrollHeight;
      prevScrollTopRef.current = container.scrollTop;
    }
  }, [loadingMore]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!loadingMore && prevScrollHeightRef.current && container) {
      const heightDiff = container.scrollHeight - prevScrollHeightRef.current;
      beginProgrammaticScroll(120, null);
      container.scrollTop = Math.max(0, prevScrollTopRef.current + heightDiff);
      prevScrollHeightRef.current = 0;
      prevScrollTopRef.current = 0;
    }
  }, [loadingMore, messages, beginProgrammaticScroll]);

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
        onUserScrollIntent={handleUserScrollIntent}
        isAtBottom={isAtBottom}
        onScrollToBottom={() => scrollToBottom('smooth')}
        onMediaLoad={handleMediaLoad}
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
