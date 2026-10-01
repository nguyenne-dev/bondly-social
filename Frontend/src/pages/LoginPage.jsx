import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/common/Toast';
import { Link2, Mail, Lock, LogIn, ArrowRight, Loader2, PenTool } from 'lucide-react';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addToast } = useToast();

  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!account.trim() || !password.trim()) {
      addToast('Vui lòng nhập đầy đủ tài khoản và mật khẩu', 'error');
      return;
    }

    try {
      setLoading(true);
      await login(account.trim(), password);
      addToast('Đăng nhập thành công!', 'success');
      navigate('/chat');
    } catch (err) {
      addToast(err.message || 'Đăng nhập thất bại', 'error');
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
          position: 'relative',
        }}
      >
        <div className="sketch-tape"></div>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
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
              boxShadow: '3px 3px 0 var(--border-color)',
            }}
          >
            <Link2 size={28} color="#fff" strokeWidth={2.5} />
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'var(--font-heading)', margin: '0 0 6px' }}>
            Đăng Nhập <span className="sketch-highlight">Bondly</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', fontFamily: 'var(--font-sketch)', margin: 0 }}>
            Kết nối và trò chuyện thời gian thực trong sổ tay vẽ tay
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-sketch)' }}>
              Email hoặc Tên đăng nhập
            </label>
            <div style={{ position: 'relative' }}>
              <Mail
                size={18}
                strokeWidth={2.2}
                style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-subtle)' }}
              />
              <input
                type="text"
                className="form-input"
                style={{ paddingLeft: '42px', height: '46px' }}
                placeholder="user@example.com hoặc username"
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <label style={{ fontSize: '0.95rem', fontWeight: 800, fontFamily: 'var(--font-sketch)' }}>
                Mật khẩu
              </label>
            </div>
            <div style={{ position: 'relative' }}>
              <Lock
                size={18}
                strokeWidth={2.2}
                style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-subtle)' }}
              />
              <input
                type="password"
                className="form-input"
                style={{ paddingLeft: '42px', height: '46px' }}
                placeholder="Nhập mật khẩu của bạn"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', height: '48px', marginTop: '12px', fontSize: '1.1rem' }}
            disabled={loading}
          >
            {loading ? <Loader2 size={20} className="animate-spin" /> : <LogIn size={20} strokeWidth={2.5} />}
            <span>Đăng Nhập Ngay</span>
          </button>
        </form>

        {/* Footer Link */}
        <div style={{ textAlign: 'center', marginTop: '28px', fontSize: '1rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)' }}>
          Chưa có tài khoản?{' '}
          <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 800, textDecoration: 'underline wavy' }}>
            Đăng ký sổ tay <ArrowRight size={16} style={{ verticalAlign: 'middle' }} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
