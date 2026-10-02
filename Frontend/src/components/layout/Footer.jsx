import React from 'react';
import { Link } from 'react-router-dom';
import { Link2, MessageSquare, Shield, Zap, Heart, Sparkles, Terminal } from 'lucide-react';

export const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderTop: '2.5px dashed var(--border-color)',
        padding: '50px 24px 24px',
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-sketch)',
        fontSize: '1rem',
        position: 'relative',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '36px',
          marginBottom: '40px',
        }}
      >
        {/* Col 1: Brand Sketch Note */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-wobbly-sm)',
                background: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--border-color)',
                boxShadow: '2px 2px 0px var(--border-color)',
              }}
            >
              <Link2 size={20} color="#fff" strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', fontFamily: 'var(--font-heading)' }}>
              Bond<span className="gradient-text">ly</span> Notebook
            </span>
          </div>
          <p style={{ lineHeight: 1.6, marginBottom: '18px', color: 'var(--text-muted)' }}>
            Mạng xã hội và trò chuyện thời gian thực theo phong cách sketchbook vẽ tay độc đáo. Gắn kết bạn bè, ghi chú ý tưởng và kết nối không độ trễ.
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <span
              style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                padding: '4px 10px',
                borderRadius: 'var(--radius-wobbly-pill)',
                background: 'var(--sketch-yellow)',
                border: '1.5px solid var(--border-color)',
                boxShadow: '1px 1px 0px var(--shadow-color)',
                color: 'var(--sketch-yellow-text)',
                transform: 'rotate(-1deg)',
              }}
            >
              ✏️ 100% Hand-Drawn UI
            </span>
            <span
              style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                padding: '4px 10px',
                borderRadius: 'var(--radius-wobbly-pill)',
                background: 'var(--sketch-green-light)',
                border: '1.5px solid var(--border-color)',
                boxShadow: '1px 1px 0px var(--border-color)',
                color: 'var(--text-main)',
                transform: 'rotate(1deg)',
              }}
            >
              🟢 Socket.IO Online
            </span>
          </div>
        </div>

        {/* Col 2: Navigation Links */}
        <div>
          <h4 style={{ color: 'var(--text-main)', fontSize: '1.15rem', fontWeight: 800, marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>
            📌 Điều Hướng Trang
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li>
              <Link to="/" style={{ color: 'inherit', textDecoration: 'none', transition: 'all 0.15s' }}>
                👉 Trang Chủ (Sổ Tay)
              </Link>
            </li>
            <li>
              <Link to="/explore" style={{ color: 'inherit', textDecoration: 'none', transition: 'all 0.15s' }}>
                🔍 Khám Phá Kênh Chat
              </Link>
            </li>
            <li>
              <Link to="/features" style={{ color: 'inherit', textDecoration: 'none', transition: 'all 0.15s' }}>
                🛠️ Sơ Đồ Kiến Trúc Hệ Thống
              </Link>
            </li>
            <li>
              <Link to="/chat" style={{ color: 'inherit', textDecoration: 'none', transition: 'all 0.15s' }}>
                💬 Bàn Trò Chuyện Trực Tuyến
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Technology Specs */}
        <div>
          <h4 style={{ color: 'var(--text-main)', fontSize: '1.15rem', fontWeight: 800, marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>
            📐 Bút Kẻ Kỹ Thuật
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li>⚡ Socket.IO Realtime Pipeline</li>
            <li>⚛️ React 18 + Vite SPA</li>
            <li>🍃 MongoDB Atlas & Indexes</li>
            <li>🔒 JWT Auth & Cookie HttpOnly</li>
            <li>🎵 Web Audio Sound FX</li>
            <li>🎨 Tactile Sketch Design System</li>
          </ul>
        </div>

        {/* Col 4: Quick Action Sticky */}
        <div>
          <div
            className="sketch-sticky"
            style={{
              padding: '18px',
              transform: 'rotate(1.5deg)',
              border: '2px solid var(--border-color)',
            }}
          >
            <div className="sketch-tape"></div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '8px', color: 'var(--sketch-yellow-text)' }}>
              Bắt Đầu Ghi Chú Ngay!
            </h4>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.45, marginBottom: '14px', color: 'var(--sketch-yellow-text)' }}>
              Tạo tài khoản chỉ mất vài nét vẽ và kết nối tức thì với bạn bè.
            </p>
            <Link
              to="/register"
              className="btn btn-primary"
              style={{ width: '100%', height: '38px', textDecoration: 'none', fontSize: '0.95rem' }}
            >
              Đăng Ký Miễn Phí 🚀
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Sketch Stamp */}
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          paddingTop: '20px',
          borderTop: '2px dashed var(--border-color)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
          fontSize: '0.95rem',
        }}
      >
        <div>
          © 2026 <strong>Bondly Sketchbook</strong>. Tác giả:{' '}
          <span style={{ fontWeight: 800, color: 'var(--primary)', textDecoration: 'underline wavy' }}>
            Nguyễn Trung Nguyên
          </span>.
        </div>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <span>⏱️ Latency: &lt; 15ms</span>
          <span>🔒 SHA-256 JWT</span>
          <span>✨ Uptime: 99.98%</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
