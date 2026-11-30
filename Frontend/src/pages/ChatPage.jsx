import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { useToast } from '../components/common/Toast';
import Sidebar from '../components/chat/Sidebar';
import ChatArea from '../components/chat/ChatArea';
import ProfileDrawer from '../components/chat/ProfileDrawer';
import FriendRequestsModal from '../components/modals/FriendRequestsModal';
import SearchUsersModal from '../components/modals/SearchUsersModal';
import ConfirmModal from '../components/modals/ConfirmModal';
import { extractPartner } from '../utils/partner';
import { useMobile } from '../hooks/useMobile';
import { useConversations } from '../hooks/useConversations';
import { useFriends } from '../hooks/useFriends';
import { useChat } from '../hooks/useChat';
import { chatApi } from '../api/chat.api';

export const ChatPage = () => {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToast } = useToast();
  const isMobile = useMobile(768);

  const {
    sendMessageSocket,
    recallMessageSocket,
    reactMessageSocket,
    markAsReadSocket,
    setOnReceiveMessage,
    setOnConversationUpdated,
    setOnTyping,
    setOnStopTyping,
    setOnReadReceipt,
    setOnMessageRecalled,
    setOnReactionUpdated,
    setOnFriendRequest,
  } = useSocket();

  // 1. Conversations state & actions
  const {
    conversations,
    setConversations,
    activeConversation,
    setActiveConversation,
    fetchConversations,
    handleStartChatWithUser,
  } = useConversations();

  // 2. Friends state & actions
  const {
    incomingRequests,
    sentRequests,
    friendsList,
    loadingRequests,
    fetchFriendRequests,
    handleAcceptRequest,
    handleRejectRequest,
    handleCancelRequest,
    handleSendFriendRequest,
    executeUnfriend,
  } = useFriends();

  // 3. Chat messages state & actions
  const {
    messages,
    setMessages,
    loadingMessages,
    loadingMore,
    hasMore,
    typingPartnerId,
    setTypingPartnerId,
    handleSendMessage,
    handleRetryMessage,
    handleRecallMessage,
    handleReactMessage,
    handleDeleteMessageForMe,
    loadMoreMessages,
  } = useChat({
    user,
    activeConversation,
    setActiveConversation,
    sendMessageSocket,
    recallMessageSocket,
    reactMessageSocket,
    fetchConversations,
  });

  // UI Drawer & Modals state
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);
  const [showRequestsModal, setShowRequestsModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [confirmModalConfig, setConfirmModalConfig] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmText: 'Xác nhận',
    cancelText: 'Hủy',
    confirmType: 'danger',
    onConfirm: () => {},
  });

  // Đánh dấu hội thoại đã đọc trên sidebar state
  const handleMarkConversationAsRead = useCallback(
    (convId) => {
      const currentUserId = (user?._id || user?.id)?.toString();
      if (!currentUserId || !convId) return;

      setConversations((prev) =>
        prev.map((c) => {
          if (c._id === convId) {
            let updatedCounts = c.unreadCounts;
            if (updatedCounts instanceof Map) {
              updatedCounts = new Map(updatedCounts);
              updatedCounts.set(currentUserId, 0);
            } else if (updatedCounts && typeof updatedCounts === 'object') {
              updatedCounts = { ...updatedCounts, [currentUserId]: 0 };
            }
            return { ...c, unreadCounts: updatedCounts };
          }
          return c;
        })
      );
    },
    [user, setConversations]
  );

  // Xử lý khi bấm chọn hội thoại từ Sidebar: chuyển active và xóa ngay badge unread
  const handleSelectConversation = useCallback(
    (conv) => {
      setActiveConversation(conv);
      if (conv?._id) {
        handleMarkConversationAsRead(conv._id);
      }
    },
    [setActiveConversation, handleMarkConversationAsRead]
  );

  // Socket Event Listeners Registry
  useEffect(() => {
    // 1. Nhận tin nhắn mới realtime
    setOnReceiveMessage(async ({ message, conversationId }) => {
      const convIdStr = conversationId?.toString();
      const activeIdStr = activeConversation?._id?.toString();

      if (activeIdStr && convIdStr === activeIdStr) {
        setMessages((prev) => {
          if (prev.some((m) => m._id === message._id)) return prev;
          return [...prev, message];
        });
        handleMarkConversationAsRead(conversationId);
        markAsReadSocket(conversationId);
        await chatApi.markAsRead(conversationId).catch(() => {});
      }
      fetchConversations();
    });

    // 2. Cập nhật sidebar conversation
    setOnConversationUpdated(async () => {
      await fetchConversations();
      if (activeConversation?._id) {
        handleMarkConversationAsRead(activeConversation._id);
      }
    });

    // 3. Typing indicator
    setOnTyping(({ senderId, conversationId }) => {
      if (activeConversation?._id === conversationId) {
        setTypingPartnerId(senderId);
      }
    });

    setOnStopTyping(({ conversationId }) => {
      if (activeConversation?._id === conversationId) {
        setTypingPartnerId(null);
      }
    });

    // 4. Read receipt
    setOnReadReceipt(({ conversationId }) => {
      if (
        activeConversation?._id &&
        conversationId?.toString() === activeConversation._id.toString()
      ) {
        setMessages((prev) =>
          prev.map((m) =>
            m.status === 'sending' || m.status === 'failed'
              ? m
              : { ...m, isRead: true, status: 'read' }
          )
        );
      }
      fetchConversations();
    });

    // 5. Message recalled
    setOnMessageRecalled(({ messageId, recalledMessage }) => {
      setMessages((prev) =>
        prev.map((m) =>
          m._id === messageId
            ? { ...m, ...recalledMessage, status: m.status }
            : m
        )
      );
      fetchConversations();
    });

    // 6. Reaction updated
    setOnReactionUpdated(({ messageId, message }) => {
      setMessages((prev) =>
        prev.map((m) =>
          m._id === messageId ? { ...m, ...message, status: m.status } : m
        )
      );
    });

    // 7. Friend Request notification
    setOnFriendRequest(({ sender }) => {
      addToast(`${sender?.fullName || sender?.username} đã gửi lời mời kết bạn cho bạn!`, 'info');
      fetchFriendRequests();
    });
  }, [
    activeConversation?._id,
    fetchConversations,
    fetchFriendRequests,
    setMessages,
    setTypingPartnerId,
    setOnReceiveMessage,
    setOnConversationUpdated,
    setOnTyping,
    setOnStopTyping,
    setOnReadReceipt,
    setOnMessageRecalled,
    setOnReactionUpdated,
    setOnFriendRequest,
    addToast,
    markAsReadSocket,
    handleMarkConversationAsRead,
  ]);

  // Tự động mở chat khi chuyển hướng từ URL (/chat?partnerId=...)
  const targetPartnerId = searchParams.get('partnerId');
  useEffect(() => {
    if (targetPartnerId) {
      handleStartChatWithUser(targetPartnerId);
      setSearchParams({}, { replace: true });
    }
  }, [targetPartnerId, conversations.length, handleStartChatWithUser, setSearchParams]);

  // Unfriend confirmation modal
  const handleUnfriend = (friendId) => {
    setConfirmModalConfig({
      isOpen: true,
      title: 'Hủy kết bạn?',
      message: 'Bạn có chắc chắn muốn hủy kết bạn với người này?',
      confirmText: 'Hủy kết bạn',
      cancelText: 'Hủy',
      confirmType: 'danger',
      onConfirm: async () => {
        const success = await executeUnfriend(friendId);
        if (success) {
          setShowProfileDrawer(false);
        }
      },
    });
  };

  const partner = extractPartner(activeConversation, user);
  const partnerId = partner?._id || partner?.id;

  // Trạng thái quan hệ với partner dùng cho ProfileDrawer
  const isPartnerFriend = partnerId
    ? friendsList.some((f) => (f._id || f.id) === partnerId)
    : false;
  const partnerIncomingRequest = partnerId
    ? incomingRequests.find((r) => (r.senderId?._id || r.senderId) === partnerId) || null
    : null;
  const partnerSentRequest = partnerId
    ? sentRequests.find((r) => (r.receiverId?._id || r.receiverId) === partnerId) || null
    : null;

  return (
    <div
      style={{
        display: 'flex',
        height: '100dvh',
        width: '100%',
        overflow: 'hidden',
        backgroundColor: 'var(--bg-app)',
      }}
    >
      {/* 1. Sidebar (Full width on mobile when no chat active) */}
      {(!isMobile || !activeConversation) && (
        <div style={{ width: isMobile ? '100%' : 'auto', height: '100%', display: 'flex' }}>
          <Sidebar
            conversations={conversations}
            activeConversation={activeConversation}
            onSelectConversation={handleSelectConversation}
            onOpenSearchModal={() => setShowSearchModal(true)}
            onOpenRequestsModal={() => setShowRequestsModal(true)}
            pendingRequestsCount={incomingRequests.length}
          />
        </div>
      )}

      {/* 2. Main Chat Area (Full width on mobile with back button) */}
      {(!isMobile || activeConversation) && (
        <ChatArea
          conversation={activeConversation}
          messages={messages}
          loadingMessages={loadingMessages}
          loadingMore={loadingMore}
          hasMore={hasMore}
          onLoadMoreMessages={loadMoreMessages}
          onSendMessage={handleSendMessage}
          onRetryMessage={handleRetryMessage}
          onRecallMessage={handleRecallMessage}
          onDeleteMessageForMe={handleDeleteMessageForMe}
          onReactMessage={handleReactMessage}
          onToggleProfile={() => setShowProfileDrawer(!showProfileDrawer)}
          onBack={isMobile ? () => setActiveConversation(null) : null}
          isTyping={typingPartnerId === (partner?._id || partner?.id)}
          isFriend={isPartnerFriend}
          incomingRequestId={partnerIncomingRequest?._id || null}
          sentRequestId={partnerSentRequest?._id || null}
          onSendFriendRequest={handleSendFriendRequest}
          onAcceptFriendRequest={handleAcceptRequest}
          onRejectFriendRequest={handleRejectRequest}
          onCancelFriendRequest={handleCancelRequest}
          onMarkConversationAsRead={handleMarkConversationAsRead}
        />
      )}

      {/* 3. Partner Profile Drawer */}
      <ProfileDrawer
        isOpen={showProfileDrawer}
        onClose={() => setShowProfileDrawer(false)}
        partner={partner}
        onUnfriend={handleUnfriend}
        onSendFriendRequest={handleSendFriendRequest}
        onAcceptFriendRequest={handleAcceptRequest}
        onRejectFriendRequest={handleRejectRequest}
        onCancelFriendRequest={handleCancelRequest}
        isFriend={isPartnerFriend}
        incomingRequestId={partnerIncomingRequest?._id || null}
        sentRequestId={partnerSentRequest?._id || null}
      />

      {/* 4. Modals */}
      <FriendRequestsModal
        isOpen={showRequestsModal}
        onClose={() => setShowRequestsModal(false)}
        incomingRequests={incomingRequests}
        sentRequests={sentRequests}
        loading={loadingRequests}
        onAccept={handleAcceptRequest}
        onReject={handleRejectRequest}
        onCancel={handleCancelRequest}
      />

      <SearchUsersModal
        isOpen={showSearchModal}
        onClose={() => setShowSearchModal(false)}
        onStartChatWithUser={handleStartChatWithUser}
        friendsList={friendsList}
      />

      <ConfirmModal
        isOpen={confirmModalConfig.isOpen}
        title={confirmModalConfig.title}
        message={confirmModalConfig.message}
        confirmText={confirmModalConfig.confirmText}
        cancelText={confirmModalConfig.cancelText}
        confirmType={confirmModalConfig.confirmType}
        onConfirm={confirmModalConfig.onConfirm}
        onClose={() => setConfirmModalConfig((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
};

export default ChatPage;
