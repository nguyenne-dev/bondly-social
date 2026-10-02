import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, UserPlus, Check, UserX, MessageSquare, Loader2, Users, Calendar, ShieldCheck, Ban } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { ImageViewerModal } from '../components/modals/ImageViewerModal';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { useToast } from '../components/common/Toast';
import { useFriends } from '../hooks/useFriends';
import { useMobile } from '../hooks/useMobile';
import { userApi } from '../api/user.api';
import Avatar from '../components/common/Avatar';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { getAvatarUrl } from '../utils/avatar';

export const UserProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToast } = useToast();
  const { isUserOnline } = useSocket();
  const isMobile = useMobile(768);

  const {
    friendsList,
    incomingRequests,
    sentRequests,
    fetchFriendRequests,
    handleSendFriendRequest,
    handleAcceptRequest,
    handleRejectRequest,
    handleCancelRequest,
    executeUnfriend,
  } = useFriends();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [viewerImage, setViewerImage] = useState(false);

  const currentUserId = user?._id || user?.id;
  const isOwnProfile = id === currentUserId;

  // Lấy public profile theo id
  const loadProfile = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      const res = await userApi.getUserById(id);
      setProfile(res?.data || null);
    } catch (err) {
      addToast('Không tìm thấy người dùng này', 'error');
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, [id, addToast]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  // Khi id đổi, làm mới luôn trạng thái quan hệ
  useEffect(() => {
    fetchFriendRequests();
  }, [id, fetchFriendRequests]);

  const isFriend =
    profile && !isOwnProfile
      ? friendsList.some((f) => (f._id || f.id) === profile._id)
      : false;
  const incomingRequest =
    profile && !isOwnProfile
      ? incomingRequests.find((r) => (r.senderId?._id || r.senderId) === profile._id) || null
      : null;
  const sentRequest =
    profile && !isOwnProfile
      ? sentRequests.find((r) => (r.receiverId?._id || r.receiverId) === profile._id) || null
      : null;

  const partnerId = profile?._id;
  const isOnline = isUserOnline(partnerId);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-app)' }}>
        <Navbar />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <LoadingSpinner message="Đang phác thảo thông tin hồ sơ..." />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-app)' }}>
      <Navbar />

      <div
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          padding: isMobile ? '24px 16px' : '44px 24px',
        }}
      >
        <div
          className="sketch-card animate-bubble-pop"
          style={{
            width: '100%',
            maxWidth: '560px',
            backgroundColor: 'var(--bg-surface)',
            border: '2.5px solid var(--border-color)',
            boxShadow: 'var(--shadow-xl)',
            padding: '36px 28px',
            alignSelf: 'flex-start',
            position: 'relative',
          }}
        >
          <div className="sketch-tape"></div>

          {/* Back button */}
          <button
            onClick={() => navigate(-1)}
            className="btn-icon"
            style={{ width: '36px', height: '36px', marginBottom: '18px' }}
            title="Quay lại"
            aria-label="Quay lại"
          >
            <ArrowLeft size={18} strokeWidth={2.5} />
          </button>

          {!profile ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)' }}>
              <p style={{ fontSize: '1.1rem' }}>Không tìm thấy người dùng này trong sổ tay.</p>
              <Link to="/chat" className="btn btn-primary" style={{ marginTop: '14px', textDecoration: 'none' }}>
                Quay lại Bàn Chat
              </Link>
            </div>
          ) : (
            <>
              {/* Avatar & Name + Action */}
              <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                <Avatar
                  user={profile}
                  src={getAvatarUrl(profile)}
                  size={100}
                  isOnline={isOnline && !isOwnProfile}
                  onClick={() => setViewerImage(true)}
                  title="Bấm để xem ảnh đại diện phóng to"
                  style={{ marginBottom: '16px' }}
                />

                <h2 style={{ fontSize: '1.75rem', fontWeight: 900, fontFamily: 'var(--font-heading)', margin: '0 0 4px' }}>
                  {profile.fullName || profile.username}
                </h2>
                <p style={{ fontSize: '1rem', color: 'var(--text-muted)', margin: 0, fontFamily: 'var(--font-sketch)', fontWeight: 700 }}>
                  @{profile.username}
                </p>

                <div style={{ display: 'inline-flex', marginTop: '10px' }}>
                  {isOwnProfile ? (
                    <span
                      style={{
                        padding: '4px 14px',
                        borderRadius: 'var(--radius-wobbly-pill)',
                        backgroundColor: 'var(--sketch-yellow)',
                        border: '1.5px solid var(--border-color)',
                        color: 'var(--sketch-yellow-text)',
                        fontWeight: 800,
                        fontFamily: 'var(--font-sketch)',
                        fontSize: '0.88rem',
                      }}
                    >
                      ✏️ Đây là trang sổ của bạn
                    </span>
                  ) : (
                    <span
                      style={{
                        padding: '4px 14px',
                        borderRadius: 'var(--radius-wobbly-pill)',
                        backgroundColor: isOnline ? 'var(--sketch-green-light)' : 'var(--bg-subtle)',
                        border: '1.5px solid var(--border-color)',
                        color: isOnline ? 'var(--text-main)' : 'var(--text-subtle)',
                        fontWeight: 800,
                        fontFamily: 'var(--font-sketch)',
                        fontSize: '0.88rem',
                      }}
                    >
                      {isOnline ? '🟢 Đang trực tuyến' : '⚪ Đang ngoại tuyến'}
                    </span>
                  )}
                </div>

                {/* Action: Kết bạn / Xác nhận / Hủy lời mời / Hủy kết bạn */}
                <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {!isOwnProfile && isFriend && (
                    <button
                      onClick={async () => {
                        const ok = await executeUnfriend(profile._id);
                        if (ok) loadProfile();
                      }}
                      className="btn btn-secondary"
                      style={{ width: '100%', color: 'var(--danger)' }}
                    >
                      <UserX size={18} strokeWidth={2.5} /> Hủy kết bạn
                    </button>
                  )}

                  {!isOwnProfile && !isFriend && incomingRequest && (
                    <>
                      <button
                        className="btn btn-primary"
                        style={{ width: '100%' }}
                        onClick={async () => {
                          await handleAcceptRequest(incomingRequest._id);
                          loadProfile();
                        }}
                      >
                        <UserPlus size={18} strokeWidth={2.5} /> Xác nhận kết bạn
                      </button>
                      <button
                        className="btn btn-secondary"
                        style={{ width: '100%' }}
                        onClick={async () => {
                          await handleRejectRequest(incomingRequest._id);
                          loadProfile();
                        }}
                      >
                        <Ban size={18} strokeWidth={2.5} /> Từ chối
                      </button>
                    </>
                  )}

                  {!isOwnProfile && !isFriend && !incomingRequest && sentRequest && (
                    <>
                      <button className="btn btn-secondary" style={{ width: '100%' }} disabled>
                        <Check size={18} strokeWidth={2.5} /> Đã gửi lời mời
                      </button>
                      <button
                        className="btn btn-secondary"
                        style={{ width: '100%' }}
                        onClick={async () => {
                          await handleCancelRequest(sentRequest._id);
                          loadProfile();
                        }}
                      >
                        <Ban size={18} strokeWidth={2.5} /> Hủy lời mời
                      </button>
                    </>
                  )}

                  {!isOwnProfile && !isFriend && !incomingRequest && !sentRequest && (
                    <button
                      className="btn btn-primary"
                      style={{ width: '100%' }}
                      onClick={async () => {
                        const ok = await handleSendFriendRequest(profile._id);
                        if (ok) loadProfile();
                      }}
                    >
                      <UserPlus size={18} strokeWidth={2.5} /> Kết bạn
                    </button>
                  )}

                  {!isOwnProfile && (
                    <button
                      className="btn btn-secondary"
                      style={{ width: '100%' }}
                      onClick={() => navigate(`/chat?partnerId=${profile._id}`)}
                    >
                      <MessageSquare size={18} strokeWidth={2.5} /> Nhắn tin
                    </button>
                  )}

                  {isOwnProfile && (
                    <button className="btn btn-secondary" style={{ width: '100%' }} onClick={() => navigate('/settings')}>
                      <Users size={18} strokeWidth={2.5} /> Chỉnh sửa trang cá nhân
                    </button>
                  )}
                </div>
              </div>

              {/* Bio */}
              {profile.bio && (
                <div
                  className="sketch-card"
                  style={{
                    padding: '16px',
                    borderRadius: 'var(--radius-wobbly-sm)',
                    backgroundColor: 'var(--bg-subtle)',
                    border: '2px dashed var(--border-color)',
                    marginBottom: '24px',
                    fontSize: '1rem',
                    lineHeight: 1.5,
                    fontFamily: 'var(--font-sketch)',
                  }}
                >
                  <p style={{ margin: 0 }}>{profile.bio}</p>
                </div>
              )}

              {/* Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontFamily: 'var(--font-sketch)' }}>
                {profile.email && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem' }}>
                    <div style={{ padding: '8px', borderRadius: 'var(--radius-wobbly-sm)', backgroundColor: 'var(--bg-subtle)', border: '1.5px solid var(--border-color)', color: 'var(--primary)' }}>
                      <Mail size={16} strokeWidth={2.5} />
                    </div>
                    <p style={{ fontWeight: 700, margin: 0 }}>{profile.email}</p>
                  </div>
                )}

                {profile.phone && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem' }}>
                    <div style={{ padding: '8px', borderRadius: 'var(--radius-wobbly-sm)', backgroundColor: 'var(--bg-subtle)', border: '1.5px solid var(--border-color)', color: 'var(--primary)' }}>
                      <Phone size={16} strokeWidth={2.5} />
                    </div>
                    <p style={{ fontWeight: 700, margin: 0 }}>{profile.phone}</p>
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem' }}>
                  <div style={{ padding: '8px', borderRadius: 'var(--radius-wobbly-sm)', backgroundColor: 'var(--bg-subtle)', border: '1.5px solid var(--border-color)', color: 'var(--primary)' }}>
                    <Users size={16} strokeWidth={2.5} />
                  </div>
                  <p style={{ fontWeight: 700, margin: 0 }}>
                    {profile.friendsCount || 0} bạn bè kết nối
                  </p>
                </div>

                {profile.createdAt && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem' }}>
                    <div style={{ padding: '8px', borderRadius: 'var(--radius-wobbly-sm)', backgroundColor: 'var(--bg-subtle)', border: '1.5px solid var(--border-color)', color: 'var(--primary)' }}>
                      <Calendar size={16} strokeWidth={2.5} />
                    </div>
                    <p style={{ fontWeight: 700, margin: 0 }}>
                      Tham gia từ {new Date(profile.createdAt).toLocaleDateString('vi-VN', { year: 'numeric', month: 'long' })}
                    </p>
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem' }}>
                  <div style={{ padding: '8px', borderRadius: 'var(--radius-wobbly-sm)', backgroundColor: 'var(--bg-subtle)', border: '1.5px solid var(--border-color)', color: 'var(--primary)' }}>
                    <ShieldCheck size={16} strokeWidth={2.5} />
                  </div>
                  <p style={{ fontWeight: 700, margin: 0 }}>JWT Token & Socket.IO Handshake</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <Footer />

      <ImageViewerModal
        isOpen={viewerImage}
        imageUrl={profile ? getAvatarUrl(profile) : ''}
        altText={profile?.fullName || profile?.username}
        onClose={() => setViewerImage(false)}
      />
    </div>
  );
};

export default UserProfilePage;