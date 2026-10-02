import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Mail, Phone, UserX, Shield, UserPlus, Check, Ban, ExternalLink } from 'lucide-react';
import { useSocket } from '../../context/SocketContext';
import { ImageViewerModal } from '../modals/ImageViewerModal';
import Avatar from '../common/Avatar';
import { getAvatarUrl } from '../../utils/avatar';

export const ProfileDrawer = ({
  isOpen,
  onClose,
  partner,
  onUnfriend,
  onSendFriendRequest,
  onAcceptFriendRequest,
  onRejectFriendRequest,
  onCancelFriendRequest,
  isFriend,
  incomingRequestId,
  sentRequestId,
}) => {
  const { isUserOnline } = useSocket();
  const navigate = useNavigate();
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [addCardDismissed, setAddCardDismissed] = useState(false);
  const partnerId = partner?._id || partner?.id;
  const isOnline = isUserOnline(partnerId);

  // Mỗi lần mở drawer lại, hiện lại card "Kết bạn" (nếu trước đó đã bấm X)
  useEffect(() => {
    if (isOpen) setAddCardDismissed(false);
  }, [isOpen]);

  if (!isOpen || !partner) return null;

  const partnerAvatar = getAvatarUrl(partner);

  return (
    <div
      className="animate-fade-in"
      style={{
        width: '320px',
        backgroundColor: 'var(--bg-surface)',
        borderLeft: '2.5px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        flexShrink: 0,
        zIndex: 20,
        fontFamily: 'var(--font-sketch)',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '16px 20px',
          borderBottom: '2.5px dashed var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, fontFamily: 'var(--font-heading)', margin: 0 }}>
          Hồ Sơ Bạn Chat
        </h3>
        <button onClick={onClose} className="btn-icon" style={{ width: '32px', height: '32px' }} aria-label="Đóng bảng thông tin">
          <X size={16} strokeWidth={2.5} />
        </button>
      </div>

      {/* Profile Body */}
      <div style={{ padding: '24px 20px', overflowY: 'auto', flex: 1 }}>
        {/* Avatar & Name + Action kết bạn / hủy kết bạn ngay dưới trạng thái */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <Avatar
            user={partner}
            src={partnerAvatar}
            size={84}
            isOnline={isOnline}
            onClick={() => setIsViewerOpen(true)}
            title="Bấm để xem ảnh đại diện phóng to"
            style={{ marginBottom: '14px' }}
          />

          <h3 style={{ fontSize: '1.3rem', fontWeight: 900, fontFamily: 'var(--font-heading)', margin: '0 0 4px' }}>
            {partner.fullName || partner.username}
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0, fontWeight: 700 }}>
            @{partner.username}
          </p>

          <div style={{ display: 'inline-flex', marginTop: '10px' }}>
            <span
              style={{
                fontFamily: 'var(--font-sketch)',
                fontSize: '0.85rem',
                fontWeight: 700,
                padding: '4px 12px',
                borderRadius: 'var(--radius-wobbly-pill)',
                backgroundColor: isOnline ? 'var(--sketch-green-light)' : 'var(--bg-subtle)',
                border: '1.5px solid var(--border-color)',
                color: isOnline ? 'var(--text-main)' : 'var(--text-subtle)',
              }}
            >
              {isOnline ? '🟢 Đang trực tuyến' : '⚪ Đang ngoại tuyến'}
            </span>
          </div>

          {/* Trạng thái quan hệ */}
          <div style={{ marginTop: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {isFriend ? (
              <button
                onClick={() => onUnfriend(partnerId)}
                className="btn btn-secondary"
                style={{ width: '100%', color: 'var(--danger)', borderColor: 'var(--border-color)' }}
              >
                <UserX size={16} strokeWidth={2.5} /> Hủy kết bạn
              </button>
            ) : incomingRequestId ? (
              <>
                <button
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => onAcceptFriendRequest?.(incomingRequestId)}
                >
                  <UserPlus size={16} strokeWidth={2.5} /> Xác nhận kết bạn
                </button>
                <button
                  className="btn btn-secondary"
                  style={{ width: '100%' }}
                  onClick={() => onRejectFriendRequest?.(incomingRequestId)}
                >
                  <Ban size={16} strokeWidth={2.5} /> Từ chối
                </button>
              </>
            ) : sentRequestId ? (
              <>
                <button className="btn btn-secondary" style={{ width: '100%' }} disabled>
                  <Check size={16} strokeWidth={2.5} /> Đã gửi lời mời
                </button>
                <button
                  className="btn btn-secondary"
                  style={{ width: '100%' }}
                  onClick={() => onCancelFriendRequest?.(sentRequestId)}
                >
                  <Ban size={16} strokeWidth={2.5} /> Hủy lời mời
                </button>
              </>
            ) : (
              !addCardDismissed && (
                <div
                  className="sketch-card"
                  style={{
                    padding: '16px',
                    borderRadius: 'var(--radius-wobbly-sm)',
                    backgroundColor: 'var(--sketch-yellow)',
                    border: '2px solid var(--border-color)',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '8px',
                      marginBottom: '6px',
                    }}
                  >
                    <p style={{ fontWeight: 800, fontSize: '0.98rem', textAlign: 'left', margin: 0, color: 'var(--sketch-yellow-text)' }}>
                      Kết bạn với{' '}
                      <span style={{ color: 'var(--primary)' }}>
                        {partner.fullName || partner.username}
                      </span>
                    </p>
                    <button
                      onClick={() => setAddCardDismissed(true)}
                      className="btn-icon"
                      style={{ width: '24px', height: '24px', flexShrink: 0 }}
                      aria-label="Đóng gợi ý kết bạn"
                      title="Tắt gợi ý"
                    >
                      <X size={14} strokeWidth={2.5} />
                    </button>
                  </div>
                  <p
                    style={{
                      fontSize: '0.88rem',
                      color: '#444',
                      lineHeight: 1.45,
                      marginBottom: '12px',
                      textAlign: 'left',
                    }}
                  >
                    Gửi lời mời kết bạn để cùng trò chuyện trong sổ tay nhé!
                  </p>
                  <button
                    className="btn btn-primary"
                    style={{ width: '100%', height: '36px', fontSize: '0.92rem' }}
                    onClick={() => onSendFriendRequest?.(partnerId)}
                  >
                    <UserPlus size={16} strokeWidth={2.5} /> Kết bạn
                  </button>
                </div>
              )
            )}
          </div>
        </div>

        {/* Bio */}
        {partner.bio && (
          <div
            className="sketch-card"
            style={{
              padding: '14px',
              borderRadius: 'var(--radius-wobbly-sm)',
              backgroundColor: 'var(--bg-subtle)',
              border: '2px dashed var(--border-color)',
              marginBottom: '20px',
              fontSize: '0.95rem',
              color: 'var(--text-main)',
              lineHeight: 1.5,
            }}
          >
            <p style={{ margin: 0 }}>{partner.bio}</p>
          </div>
        )}

        {/* Details list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
          {partner.email && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.95rem' }}>
              <div style={{ padding: '8px', borderRadius: 'var(--radius-wobbly-sm)', backgroundColor: 'var(--bg-subtle)', border: '1.5px solid var(--border-color)', color: 'var(--primary)' }}>
                <Mail size={16} strokeWidth={2.5} />
              </div>
              <div style={{ overflow: 'hidden' }}>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', margin: 0 }}>Email</p>
                <p style={{ fontWeight: 700, textOverflow: 'ellipsis', overflow: 'hidden', margin: 0 }}>{partner.email}</p>
              </div>
            </div>
          )}

          {partner.phone && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.95rem' }}>
              <div style={{ padding: '8px', borderRadius: 'var(--radius-wobbly-sm)', backgroundColor: 'var(--bg-subtle)', border: '1.5px solid var(--border-color)', color: 'var(--primary)' }}>
                <Phone size={16} strokeWidth={2.5} />
              </div>
              <div>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', margin: 0 }}>Số điện thoại</p>
                <p style={{ fontWeight: 700, margin: 0 }}>{partner.phone}</p>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.95rem' }}>
            <div style={{ padding: '8px', borderRadius: 'var(--radius-wobbly-sm)', backgroundColor: 'var(--bg-subtle)', border: '1.5px solid var(--border-color)', color: 'var(--primary)' }}>
              <Shield size={16} strokeWidth={2.5} />
            </div>
            <div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', margin: 0 }}>Bảo mật kết nối</p>
              <p style={{ fontWeight: 700, margin: 0 }}>JWT Token & Socket.IO</p>
            </div>
          </div>
        </div>

        {/* Xem trang cá nhân đầy đủ */}
        <button
          onClick={() => {
            navigate(`/user/${partnerId}`);
            onClose();
          }}
          className="btn btn-secondary"
          style={{ width: '100%', marginBottom: '4px' }}
        >
          <ExternalLink size={16} strokeWidth={2.2} /> Xem trang cá nhân
        </button>
      </div>

      <ImageViewerModal
        isOpen={isViewerOpen}
        imageUrl={partnerAvatar}
        altText={partner.fullName || partner.username}
        onClose={() => setIsViewerOpen(false)}
      />
    </div>
  );
};

export default ProfileDrawer;
