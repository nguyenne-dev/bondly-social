import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { ImageViewerModal } from '../components/modals/ImageViewerModal';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../components/common/Toast';
import { userApi } from '../api/user.api';
import { uploadApi } from '../api/upload.api';
import { getAvatarUrl } from '../utils/avatar';
import { AVATAR_PRESETS } from '../utils/constants';
import { 
  User, 
  Lock, 
  Bell, 
  Palette, 
  LogOut, 
  Save, 
  Loader2, 
  CheckCircle2, 
  ShieldCheck,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  PenTool
} from 'lucide-react';

export const SettingsPage = () => {
  const { user, updateUser, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [viewerImage, setViewerImage] = useState(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  // Profile form
  const [profileData, setProfileData] = useState({
    fullName: user?.fullName || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
    phone: user?.phone || '',
    gender: user?.gender || 'other',
  });

  // Password form
  const [passData, setPassData] = useState({
    newPass: '',
    confirmPass: '',
  });

  // Sound toggle
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = localStorage.getItem('bondly_sound');
    return saved !== 'disabled';
  });

  const handleToggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    localStorage.setItem('bondly_sound', nextState ? 'enabled' : 'disabled');
    addToast(nextState ? 'Đã bật âm thanh thông báo' : 'Đã tắt âm thanh thông báo', 'info');
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await userApi.updateProfile(profileData);
      if (res?.data) {
        updateUser(res.data);
      } else {
        updateUser(profileData);
      }
      addToast('Cập nhật thông tin hồ sơ thành công!', 'success');
    } catch (err) {
      addToast(err.message || 'Lỗi khi cập nhật thông tin', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passData.newPass.length < 6) {
      addToast('Mật khẩu mới phải có ít nhất 6 ký tự', 'error');
      return;
    }
    if (passData.newPass !== passData.confirmPass) {
      addToast('Xác nhận mật khẩu không khớp', 'error');
      return;
    }

    try {
      setLoading(true);
      await userApi.changePassword({ newPass: passData.newPass });
      addToast('Đổi mật khẩu thành công!', 'success');
      setPassData({ newPass: '', confirmPass: '' });
    } catch (err) {
      addToast(err.message || 'Lỗi khi đổi mật khẩu', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    if (window.confirm('Bạn có chắc chắn muốn đăng xuất khỏi sổ tay?')) {
      logout();
      addToast('Đã đăng xuất tài khoản', 'info');
      navigate('/login');
    }
  };

  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  // Avatar upload handler directly to Cloudinary
  const handleAvatarFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingAvatar(true);
      addToast('Đang tải ảnh lên máy chủ Cloudinary...', 'info');

      const res = await uploadApi.uploadAvatar(file);
      if (res?.data?.avatarUrl) {
        setProfileData((prev) => ({ ...prev, avatar: res.data.avatarUrl }));
        if (res.data.user) {
          updateUser(res.data.user);
        }
        addToast('Tải ảnh đại diện lên Cloudinary thành công!', 'success');
      }
    } catch (err) {
      console.error('Lỗi khi tải ảnh lên Cloudinary:', err);
      addToast(err.message || 'Lỗi khi tải ảnh lên đám mây', 'error');
    } finally {
      setUploadingAvatar(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 24px', flex: 1, width: '100%' }}>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 900, marginBottom: '24px', fontFamily: 'var(--font-heading)' }}>
          Cài Đặt <span className="sketch-highlight">Sổ Tay Tài Khoản</span>
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '30px' }} className="settings-layout">
          {/* Sidebar Tabs: Tactile Sketch Buttons */}
          <div
            className="sketch-card"
            style={{
              padding: '16px',
              height: 'fit-content',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              backgroundColor: 'var(--bg-surface)',
              position: 'relative',
            }}
          >
            <button
              onClick={() => setActiveTab('profile')}
              className={activeTab === 'profile' ? 'btn btn-primary' : 'btn btn-secondary'}
              style={{
                width: '100%',
                justifyContent: 'flex-start',
                padding: '12px 16px',
                fontSize: '1rem',
                backgroundColor: activeTab === 'profile' ? 'var(--sketch-yellow)' : 'var(--bg-surface)',
                color: activeTab === 'profile' ? 'var(--sketch-yellow-text)' : 'var(--text-main)',
                transform: activeTab === 'profile' ? 'rotate(-1deg)' : 'none',
              }}
            >
              <User size={18} strokeWidth={2.5} />
              <span>Hồ Sơ Cá Nhân</span>
            </button>

            <button
              onClick={() => setActiveTab('security')}
              className={activeTab === 'security' ? 'btn btn-primary' : 'btn btn-secondary'}
              style={{
                width: '100%',
                justifyContent: 'flex-start',
                padding: '12px 16px',
                fontSize: '1rem',
                backgroundColor: activeTab === 'security' ? 'var(--sketch-yellow)' : 'var(--bg-surface)',
                color: activeTab === 'security' ? 'var(--sketch-yellow-text)' : 'var(--text-main)',
                transform: activeTab === 'security' ? 'rotate(1deg)' : 'none',
              }}
            >
              <Lock size={18} strokeWidth={2.5} />
              <span>Bảo Mật & Mật Khẩu</span>
            </button>

            <button
              onClick={() => setActiveTab('preferences')}
              className={activeTab === 'preferences' ? 'btn btn-primary' : 'btn btn-secondary'}
              style={{
                width: '100%',
                justifyContent: 'flex-start',
                padding: '12px 16px',
                fontSize: '1rem',
                backgroundColor: activeTab === 'preferences' ? 'var(--sketch-yellow)' : 'var(--bg-surface)',
                color: activeTab === 'preferences' ? 'var(--sketch-yellow-text)' : 'var(--text-main)',
                transform: activeTab === 'preferences' ? 'rotate(-1deg)' : 'none',
              }}
            >
              <Palette size={18} strokeWidth={2.5} />
              <span>Giao Diện & Âm Thanh</span>
            </button>

            <hr style={{ border: 'none', borderTop: '2px dashed var(--border-color)', margin: '8px 0' }} />

            <button
              onClick={handleLogout}
              className="btn btn-ghost"
              style={{
                width: '100%',
                justifyContent: 'flex-start',
                padding: '12px 16px',
                color: 'var(--danger)',
                fontSize: '1rem',
              }}
            >
              <LogOut size={18} strokeWidth={2.5} />
              <span>Đăng Xuất</span>
            </button>
          </div>

          {/* Main Tab Content */}
          <div
            className="sketch-card"
            style={{
              padding: '36px 32px',
              backgroundColor: 'var(--bg-surface)',
              border: '2.5px solid var(--border-color)',
              boxShadow: 'var(--shadow-xl)',
              position: 'relative',
            }}
          >
            <div className="sketch-tape"></div>

            {activeTab === 'profile' && (
              <form onSubmit={handleUpdateProfile}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '22px', fontFamily: 'var(--font-heading)' }}>
                  Hồ Sơ Cá Nhân
                </h3>

                {/* Avatar Preview & Upload Area */}
                <div
                  className="sketch-card"
                  style={{
                    marginBottom: '28px',
                    padding: '22px',
                    backgroundColor: 'var(--bg-subtle)',
                    border: '2px dashed var(--border-color)',
                  }}
                >
                  <label style={{ display: 'block', fontSize: '1rem', fontWeight: 800, marginBottom: '14px', fontFamily: 'var(--font-sketch)' }}>
                    Ảnh đại diện
                  </label>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
                    {/* Clickable Avatar with Camera Overlay & Fullscreen Preview */}
                    <div style={{ position: 'relative' }}>
                      <input
                        type="file"
                        id="avatar-file-input"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={handleAvatarFileSelect}
                        disabled={uploadingAvatar}
                      />
                      <div
                        onClick={() => {
                          const currentAvt = getAvatarUrl({ ...profileData, username: user?.username });
                          setViewerImage(currentAvt);
                          setIsViewerOpen(true);
                        }}
                        style={{ cursor: 'pointer', display: 'block', position: 'relative' }}
                        title="Bấm để xem ảnh phóng to toàn màn hình"
                      >
                        <img
                          src={getAvatarUrl({ ...profileData, username: user?.username })}
                          alt="Avatar"
                          style={{
                            width: '88px',
                            height: '88px',
                            borderRadius: 'var(--radius-wobbly-md)',
                            objectFit: 'cover',
                            border: '2.5px solid var(--border-color)',
                            boxShadow: 'var(--shadow-sm)',
                            display: 'block',
                            opacity: uploadingAvatar ? 0.5 : 1,
                            transition: 'opacity 0.2s ease',
                          }}
                        />
                      </div>

                      <label
                        htmlFor="avatar-file-input"
                        style={{
                          position: 'absolute',
                          bottom: '-4px',
                          right: '-4px',
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          backgroundColor: 'var(--primary)',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '2px solid var(--border-color)',
                          boxShadow: 'var(--shadow-sm)',
                          cursor: uploadingAvatar ? 'wait' : 'pointer',
                        }}
                        title="Tải ảnh mới từ máy tính"
                      >
                        {uploadingAvatar ? <Loader2 size={16} className="animate-spin" /> : '📷'}
                      </label>
                    </div>

                    <div style={{ flex: 1, minWidth: '200px' }}>
                      <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
                        <label
                          htmlFor="avatar-file-input"
                          className="btn btn-primary"
                          style={{ height: '38px', padding: '0 16px', fontSize: '0.92rem', cursor: uploadingAvatar ? 'wait' : 'pointer' }}
                        >
                          {uploadingAvatar ? 'Đang tải lên...' : 'Tải ảnh từ máy'}
                        </label>

                        {profileData.avatar && (
                          <button
                            type="button"
                            onClick={() => setProfileData((prev) => ({ ...prev, avatar: '' }))}
                            className="btn btn-secondary"
                            style={{ height: '38px', padding: '0 14px', fontSize: '0.92rem', color: 'var(--danger)' }}
                            disabled={uploadingAvatar}
                          >
                            Xóa ảnh
                          </button>
                        )}
                      </div>

                      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)', margin: 0 }}>
                        Chọn ảnh từ thiết bị hoặc chọn nhanh các con dấu avatar mẫu:
                      </p>

                      {/* Presets List: Hand-drawn stamps */}
                      <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
                        {AVATAR_PRESETS.map((presetUrl, idx) => (
                          <img
                            key={idx}
                            src={presetUrl}
                            alt={`Preset ${idx + 1}`}
                            onClick={() => setProfileData((prev) => ({ ...prev, avatar: presetUrl }))}
                            style={{
                              width: '36px',
                              height: '36px',
                              borderRadius: 'var(--radius-wobbly-sm)',
                              objectFit: 'cover',
                              cursor: 'pointer',
                              border: profileData.avatar === presetUrl ? '2.5px solid var(--primary)' : '1.5px solid var(--border-color)',
                              boxShadow: profileData.avatar === presetUrl ? '2px 2px 0 var(--shadow-color)' : 'none',
                              opacity: profileData.avatar === presetUrl ? 1 : 0.75,
                              transform: profileData.avatar === presetUrl ? 'scale(1.1) rotate(-2deg)' : 'none',
                              transition: 'all 0.15s ease',
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-sketch)' }}>
                      Họ và tên
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      value={profileData.fullName}
                      onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-sketch)' }}>
                      Lời giới thiệu (Bio)
                    </label>
                    <textarea
                      className="form-input"
                      rows={3}
                      style={{ height: 'auto', padding: '10px 14px' }}
                      placeholder="Chia sẻ đôi nét bút về bản thân hoặc công nghệ yêu thích..."
                      value={profileData.bio}
                      onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-sketch)' }}>
                        Số điện thoại
                      </label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="0987654321"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-sketch)' }}>
                        Giới tính
                      </label>
                      <select
                        className="form-input"
                        value={profileData.gender}
                        onChange={(e) => setProfileData({ ...profileData, gender: e.target.value })}
                      >
                        <option value="male">Nam</option>
                        <option value="female">Nữ</option>
                        <option value="other">Khác</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ marginTop: '16px', height: '48px', alignSelf: 'flex-start', padding: '0 28px', fontSize: '1.05rem' }}
                    disabled={loading}
                  >
                    {loading ? <Loader2 size={20} className="animate-spin" /> : <Save size={20} strokeWidth={2.5} />}
                    <span>Lưu Thay Đổi</span>
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'security' && (
              <form onSubmit={handleChangePassword}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '22px', fontFamily: 'var(--font-heading)' }}>
                  Bảo Mật & Đổi Mật Khẩu
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '460px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-sketch)' }}>
                      Mật khẩu mới
                    </label>
                    <input
                      type="password"
                      className="form-input"
                      placeholder="Tối thiểu 6 ký tự"
                      value={passData.newPass}
                      onChange={(e) => setPassData({ ...passData, newPass: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-sketch)' }}>
                      Xác nhận mật khẩu mới
                    </label>
                    <input
                      type="password"
                      className="form-input"
                      placeholder="Nhập lại mật khẩu mới"
                      value={passData.confirmPass}
                      onChange={(e) => setPassData({ ...passData, confirmPass: e.target.value })}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ marginTop: '16px', height: '48px', alignSelf: 'flex-start', padding: '0 28px', fontSize: '1.05rem' }}
                    disabled={loading}
                  >
                    {loading ? <Loader2 size={20} className="animate-spin" /> : <ShieldCheck size={20} strokeWidth={2.5} />}
                    <span>Cập Nhật Mật Khẩu</span>
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'preferences' && (
              <div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '22px', fontFamily: 'var(--font-heading)' }}>
                  Tùy Chọn Giao Diện & Âm Thanh
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {/* Theme setting */}
                  <div
                    className="sketch-card"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '20px',
                      backgroundColor: 'var(--bg-subtle)',
                      border: '2px solid var(--border-color)',
                    }}
                  >
                    <div>
                      <h4 style={{ fontSize: '1.15rem', fontWeight: 800, fontFamily: 'var(--font-heading)', margin: 0 }}>
                        Chế Độ Màu Sắc
                      </h4>
                      <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)', margin: '4px 0 0' }}>
                        Hiện tại đang sử dụng chủ đề <strong>{theme === 'dark' ? 'Bảng Phấn Tối' : 'Giấy Sổ Tay Sáng'}</strong>
                      </p>
                    </div>

                    <button onClick={toggleTheme} className="btn btn-secondary">
                      {theme === 'dark' ? <Sun size={18} strokeWidth={2.5} /> : <Moon size={18} strokeWidth={2.5} />}
                      <span>{theme === 'dark' ? 'Đổi sang Sáng' : 'Đổi sang Tối'}</span>
                    </button>
                  </div>

                  {/* Sound setting */}
                  <div
                    className="sketch-card"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '20px',
                      backgroundColor: 'var(--bg-subtle)',
                      border: '2px solid var(--border-color)',
                    }}
                  >
                    <div>
                      <h4 style={{ fontSize: '1.15rem', fontWeight: 800, fontFamily: 'var(--font-heading)', margin: 0 }}>
                        Âm Thanh Web Audio
                      </h4>
                      <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)', margin: '4px 0 0' }}>
                        Phát âm thanh chuông khi có tin nhắn mới hoặc thông báo kết bạn
                      </p>
                    </div>

                    <button onClick={handleToggleSound} className="btn btn-secondary">
                      {soundEnabled ? <Volume2 size={18} color="var(--primary)" strokeWidth={2.5} /> : <VolumeX size={18} color="var(--text-subtle)" strokeWidth={2.5} />}
                      <span>{soundEnabled ? 'Đang Bật' : 'Đã Tắt'}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <ImageViewerModal
        isOpen={isViewerOpen}
        imageUrl={viewerImage}
        altText="Ảnh đại diện"
        onClose={() => setIsViewerOpen(false)}
      />

      <Footer />
    </div>
  );
};

export default SettingsPage;
