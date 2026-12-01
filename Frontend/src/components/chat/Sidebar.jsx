import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSocket } from '../../context/SocketContext';
import { useTheme } from '../../context/ThemeContext';
import { 
  Search, 
  UserPlus, 
  Users, 
  LogOut, 
  Moon, 
  Sun, 
  MessageSquare,
  Sparkles,
  Settings,
  MoreVertical,
  PenTool
} from 'lucide-react';
import Avatar from '../common/Avatar';
import { extractPartner } from '../../utils/partner';
import { formatTime } from '../../utils/date';

export const Sidebar = ({
  conversations,
  activeConversation,
  onSelectConversation,
  onOpenSearchModal,
  onOpenRequestsModal,
  pendingRequestsCount,
}) => {
  const { user, logout } = useAuth();
  const { isUserOnline } = useSocket();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  // Lọc cuộc hội thoại theo tên bạn chat (memoized)
  const filteredConversations = useMemo(() => {
    if (!searchTerm.trim()) return conversations;
    const term = searchTerm.toLowerCase();
    return conversations.filter((conv) => {
      const partner = extractPartner(conv, user);
      const partnerName = partner?.fullName || partner?.username || '';
      return partnerName.toLowerCase().includes(term);
    });
  }, [conversations, searchTerm, user]);

  return (
    <div className="sidebar-container">
      {/* 1. Brand & Current User Header */}
      <div className="sidebar-header-bar">
        <Link
          to="/settings"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '9px',
            flex: 1,
            minWidth: 0,
            overflow: 'hidden',
            textDecoration: 'none',
            color: 'inherit',
          }}
          title="Bấm để vào Cài đặt & Đổi ảnh đại diện"
        >
          <Avatar
            user={user}
            size={38}
            isOnline={true}
          />
          <div style={{ minWidth: 0, flex: 1 }}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, fontFamily: 'var(--font-body)', margin: 0, lineHeight: 1.15 }}>
              Bond<span className="gradient-text">ly</span>
            </h2>
            <span
              style={{
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
                fontWeight: 500,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                display: 'block',
              }}
            >
              {user?.fullName || user?.username}
            </span>
          </div>
        </Link>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexShrink: 0 }}>
          <button
            onClick={toggleTheme}
            className="btn-icon"
            style={{ width: '32px', height: '32px' }}
            title="Đổi giao diện Sáng / Tối"
            aria-label="Chuyển đổi giao diện sáng tối"
          >
            {isDark ? <Sun size={15} strokeWidth={2.1} /> : <Moon size={15} strokeWidth={2.1} />}
          </button>

          <button
            onClick={onOpenRequestsModal}
            className="btn-icon"
            style={{ width: '32px', height: '32px', position: 'relative' }}
            title="Lời mời kết bạn"
            aria-label="Xem lời mời kết bạn"
          >
            <Users size={15} strokeWidth={2.1} />
            {pendingRequestsCount > 0 && (
              <span
                className="badge-unread"
                style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-5px',
                  minWidth: '18px',
                  height: '18px',
                  fontSize: '0.7rem',
                }}
              >
                {pendingRequestsCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenSearchModal}
            className="btn-icon"
            style={{ width: '32px', height: '32px' }}
            title="Tìm kiếm bạn bè mới"
            aria-label="Tìm kiếm người dùng mới"
          >
            <UserPlus size={15} strokeWidth={2.1} />
          </button>

          <Link
            to="/settings"
            className="btn-icon"
            style={{ width: '32px', height: '32px', textDecoration: 'none' }}
            title="Cài đặt & Cập nhật ảnh đại diện"
            aria-label="Cài đặt tài khoản"
          >
            <Settings size={15} strokeWidth={2.1} />
          </Link>

          <button
            onClick={logout}
            className="btn-icon"
            style={{ width: '32px', height: '32px', color: 'var(--danger)' }}
            title="Đăng xuất"
            aria-label="Đăng xuất tài khoản"
          >
            <LogOut size={15} strokeWidth={2.1} />
          </button>
        </div>
      </div>

      {/* 2. Search Box */}
      <div style={{ padding: '12px 14px 8px' }}>
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Search
            size={16}
            strokeWidth={2.5}
            style={{
              position: 'absolute',
              left: '12px',
              color: 'var(--text-subtle)',
            }}
          />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: '36px', height: '40px', fontSize: '0.95rem' }}
            placeholder="Tìm kiếm cuộc trò chuyện..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* 3. Conversations List */}
      <div className="sidebar-conversation-list">
        {filteredConversations.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '40px 16px',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-sketch)',
            }}
          >
            <MessageSquare size={38} color="var(--text-subtle)" strokeWidth={2} style={{ marginBottom: '12px' }} />
            <p style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)' }}>Chưa có cuộc trò chuyện</p>
            <p style={{ fontSize: '0.9rem', marginTop: '4px', color: 'var(--text-subtle)' }}>
              Hãy bấm vào icon thêm bạn để bắt đầu trò chuyện ngay nhé!
            </p>
          </div>
        ) : (
          filteredConversations.map((conv) => {
            const partner = extractPartner(conv, user);
            const partnerId = partner?._id || partner?.id;
            const isOnline = isUserOnline(partnerId);
            const isActive = activeConversation?._id === conv._id;

            // Unread Count
            const currentUserId = (user?._id || user?.id)?.toString();
            const unreadCount =
              conv.unreadCounts instanceof Map
                ? conv.unreadCounts.get(currentUserId) || 0
                : conv.unreadCounts?.[currentUserId] || 0;

            // Last message format
            const lastMsg = conv.lastMessage;
            const isRecalled = lastMsg?.isRecalled;
            const lastMsgText = isRecalled
              ? 'Tin nhắn đã thu hồi'
              : lastMsg?.text || (lastMsg?.media?.url ? 'Đã gửi một hình ảnh' : 'Bắt đầu cuộc trò chuyện');

            const isMyMessage =
              lastMsg?.senderId?._id === (user?._id || user?.id) ||
              lastMsg?.senderId === (user?._id || user?.id);

            return (
              <div
                key={conv._id}
                onClick={() => onSelectConversation(conv)}
                className={`sidebar-conversation-item ${isActive ? 'active' : ''}`}
              >
                {/* Avatar with Online badge */}
                <Avatar user={partner} size={46} isOnline={isOnline} />

                {/* Info preview */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '2px',
                    }}
                  >
                    <h4
                      style={{
                        fontSize: '1rem',
                        fontWeight: unreadCount > 0 && !isActive ? 800 : 700,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        color: 'var(--text-main)',
                        fontFamily: 'var(--font-heading)',
                        margin: 0,
                      }}
                    >
                      {partner?.fullName || partner?.username}
                    </h4>

                    <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontFamily: 'var(--font-sketch)', fontWeight: 700 }}>
                      {formatTime(conv.updatedAt)}
                    </span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                    }}
                  >
                    <p
                      style={{
                        fontSize: '0.88rem',
                        color: unreadCount > 0 && !isActive ? 'var(--text-main)' : 'var(--text-muted)',
                        fontWeight: unreadCount > 0 && !isActive ? 700 : 500,
                        fontStyle: isRecalled ? 'italic' : 'normal',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        maxWidth: '180px',
                        fontFamily: 'var(--font-sketch)',
                        margin: 0,
                      }}
                    >
                      {isMyMessage && !isRecalled ? 'Bạn: ' : ''}
                      {lastMsgText}
                    </p>

                    {unreadCount > 0 && !isActive && <span className="badge-unread">{unreadCount}</span>}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Sidebar;
