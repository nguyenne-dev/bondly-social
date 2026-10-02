import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/common/Toast';
import { Link2, Mail, Lock, User, UserPlus, ArrowRight, Loader2 } from 'lucide-react';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      addToast('Mật khẩu xác nhận không khớp!', 'error');
      return;
    }

    try {
      setLoading(true);
      await register({
        fullName: formData.fullName.trim(),
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });

      addToast('Mã OTP xác thực đã được gửi tới email của bạn!', 'success');
      navigate(`/verify-email?email=${encodeURIComponent(formData.email.trim())}`);
    } catch (err) {
      addToast(err.message || 'Đăng ký thất bại', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '30px 20px',
        backgroundColor: 'var(--bg-app)',
        backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.1) 1.5px, transparent 1.5px)',
        backgroundSize: '24px 24px',
      }}
    >
      <div
        className="sketch-card animate-bubble-pop"
        style={{
          width: '100%',
          maxWidth: '480px',
          padding: '40px 32px 36px',
          backgroundColor: 'var(--bg-surface)',
          border: '2.5px solid var(--border-color)',
          boxShadow: 'var(--shadow-xl)',
          position: 'relative',
        }}
      >
        <div className="sketch-tape"></div>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div
            style={{
              width: '54px',
              height: '54px',
              borderRadius: 'var(--radius-wobbly-sm)',
              background: 'var(--primary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '14px',
              border: '2px solid var(--border-color)',
              boxShadow: '3px 3px 0 var(--shadow-color)',
            }}
          >
            <Link2 size={28} color="#fff" strokeWidth={2.5} />
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'var(--font-heading)', margin: '0 0 6px' }}>
            Tạo Trang Sổ <span className="sketch-highlight">Mới</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', fontFamily: 'var(--font-sketch)', margin: 0 }}>
            Tham gia cộng đồng mạng xã hội & chat Bondly Sketchbook
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-sketch)' }}>
              Họ và tên
            </label>
            <div style={{ position: 'relative' }}>
              <User
                size={18}
                strokeWidth={2.2}
                style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-subtle)' }}
              />
              <input
                type="text"
                name="fullName"
                className="form-input"
                style={{ paddingLeft: '42px', height: '46px' }}
                placeholder="Nguyễn Văn A"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-sketch)' }}>
              Tên đăng nhập (Username)
            </label>
            <div style={{ position: 'relative' }}>
              <User
                size={18}
                strokeWidth={2.2}
                style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-subtle)' }}
              />
              <input
                type="text"
                name="username"
                className="form-input"
                style={{ paddingLeft: '42px', height: '46px' }}
                placeholder="nguyendev"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-sketch)' }}>
              Địa chỉ Email
            </label>
            <div style={{ position: 'relative' }}>
              <Mail
                size={18}
                strokeWidth={2.2}
                style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-subtle)' }}
              />
              <input
                type="email"
                name="email"
                className="form-input"
                style={{ paddingLeft: '42px', height: '46px' }}
                placeholder="user@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-sketch)' }}>
              Mật khẩu
            </label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={18}
                strokeWidth={2.2}
                style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-subtle)' }}
              />
              <input
                type="password"
                name="password"
                className="form-input"
                style={{ paddingLeft: '42px', height: '46px' }}
                placeholder="Tối thiểu 6 ký tự"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-sketch)' }}>
              Xác nhận mật khẩu
            </label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={18}
                strokeWidth={2.2}
                style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-subtle)' }}
              />
              <input
                type="password"
                name="confirmPassword"
                className="form-input"
                style={{ paddingLeft: '42px', height: '46px' }}
                placeholder="Nhập lại mật khẩu"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', height: '48px', marginTop: '10px', fontSize: '1.1rem' }}
            disabled={loading}
          >
            {loading ? <Loader2 size={20} className="animate-spin" /> : <UserPlus size={20} strokeWidth={2.5} />}
            <span>Đăng Ký Tài Khoản</span>
          </button>
        </form>

        {/* Footer Link */}
        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '1rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)' }}>
          Đã có tài khoản?{' '}
          <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 800, textDecoration: 'underline wavy' }}>
            Đăng nhập ngay <ArrowRight size={16} style={{ verticalAlign: 'middle' }} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
