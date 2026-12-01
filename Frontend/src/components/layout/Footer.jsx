import React from 'react';
import { Link } from 'react-router-dom';
import { Link2, ArrowRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-color)',
        padding: '48px 24px 28px',
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-body)',
        fontSize: '0.92rem',
      }}
    >
      <div
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '36px',
          marginBottom: '40px',
        }}
      >
        {/* Brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Link2 size={17} color="#fff" strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
              Bondly
            </span>
          </div>
          <p style={{ lineHeight: 1.6, color: 'var(--text-muted)', maxWidth: '300px' }}>
            Ứng dụng nhắn tin trực tiếp, chia sẻ hình ảnh gốc và kết nối bạn bè theo thời gian thực trên nền web.
          </p>
        </div>

        {/* Product Links */}
        <div>
          <h4 style={{ color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: 700, marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Sản phẩm
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li>
              <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
                Trang chủ
              </Link>
            </li>
            <li>
              <Link to="/explore" style={{ color: 'inherit', textDecoration: 'none' }}>
                Khám phá kênh
              </Link>
            </li>
            <li>
              <Link to="/features" style={{ color: 'inherit', textDecoration: 'none' }}>
                Chi tiết tính năng
              </Link>
            </li>
            <li>
              <Link to="/chat" style={{ color: 'inherit', textDecoration: 'none' }}>
                Mở hộp thoại chat
              </Link>
            </li>
          </ul>
        </div>

        {/* Account Links */}
        <div>
          <h4 style={{ color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: 700, marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Tài khoản
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li>
              <Link to="/login" style={{ color: 'inherit', textDecoration: 'none' }}>
                Đăng nhập
              </Link>
            </li>
            <li>
              <Link to="/register" style={{ color: 'inherit', textDecoration: 'none' }}>
                Tạo tài khoản mới
              </Link>
            </li>
            <li>
              <Link to="/settings" style={{ color: 'inherit', textDecoration: 'none' }}>
                Cài đặt hồ sơ
              </Link>
            </li>
          </ul>
        </div>

        {/* Quick Action Card */}
        <div>
          <div
            style={{
              padding: '20px',
              backgroundColor: 'var(--bg-subtle)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
            }}
          >
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text-main)' }}>
              Trò chuyện ngay trên web
            </h4>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.5, marginBottom: '14px', color: 'var(--text-muted)' }}>
              Tạo tài khoản miễn phí, thêm bạn bè và nhắn tin tức thì từ bất kỳ trình duyệt nào.
            </p>
            <Link
              to="/register"
              className="btn btn-primary"
              style={{ width: '100%', height: '38px', fontSize: '0.88rem' }}
            >
              <span>Tạo tài khoản</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          paddingTop: '20px',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          fontSize: '0.85rem',
          color: 'var(--text-subtle)',
        }}
      >
        <div>© 2026 Bondly. Phát triển bởi Nguyễn Trung Nguyên.</div>
        <div>Nhắn tin realtime trên nền web</div>
      </div>
    </footer>
  );
};

export default Footer;
