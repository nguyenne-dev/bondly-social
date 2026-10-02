import React, { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/common/Toast';
import { MailCheck, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';

export const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams();
  const emailParam = searchParams.get('email') || '';
  const navigate = useNavigate();
  const { verifyOtp } = useAuth();
  const { addToast } = useToast();

  const [email, setEmail] = useState(emailParam);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otp.trim() || !email.trim()) {
      addToast('Vui lòng nhập đầy đủ email và mã OTP', 'error');
      return;
    }

    try {
      setLoading(true);
      await verifyOtp(email.trim(), otp.trim());
      addToast('Xác thực email thành công! Bạn có thể đăng nhập ngay.', 'success');
      navigate('/login');
    } catch (err) {
      addToast(err.message || 'Mã OTP không hợp lệ hoặc đã hết hạn', 'error');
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
          maxWidth: '440px',
          padding: '40px 32px 36px',
          backgroundColor: 'var(--bg-surface)',
          border: '2.5px solid var(--border-color)',
          boxShadow: 'var(--shadow-xl)',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        <div className="sketch-tape"></div>

        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: 'var(--radius-wobbly-sm)',
            background: 'var(--sketch-yellow)',
            color: 'var(--sketch-yellow-text)',
            border: '2px solid var(--border-color)',
            boxShadow: '3px 3px 0 var(--shadow-color)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
          }}
        >
          <MailCheck size={30} strokeWidth={2.5} />
        </div>

        <h1 style={{ fontSize: '1.9rem', fontWeight: 900, marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
          Xác Thực <span className="sketch-highlight">Email</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '24px', lineHeight: 1.5, fontFamily: 'var(--font-sketch)' }}>
          Nhập mã OTP 6 số đã được gửi tới hòm thư của bạn để kích hoạt trang sổ cá nhân
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <input
            type="email"
            className="form-input"
            placeholder="Email đăng ký"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ height: '46px' }}
          />

          <input
            type="text"
            className="form-input"
            style={{
              textAlign: 'center',
              letterSpacing: '8px',
              fontSize: '1.6rem',
              fontWeight: 800,
              height: '52px',
              fontFamily: 'var(--font-mono)',
            }}
            maxLength={6}
            placeholder="● ● ● ● ● ●"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
            autoFocus
          />

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', height: '48px', marginTop: '10px', fontSize: '1.1rem' }}
            disabled={loading}
          >
            {loading ? <Loader2 size={20} className="animate-spin" /> : <CheckCircle2 size={20} strokeWidth={2.5} />}
            <span>Kích Hoạt Tài Khoản</span>
          </button>
        </form>

        <div style={{ marginTop: '24px', fontSize: '1rem', fontFamily: 'var(--font-sketch)' }}>
          <Link to="/login" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
            Quay lại đăng nhập <ArrowRight size={16} style={{ verticalAlign: 'middle' }} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmailPage;
