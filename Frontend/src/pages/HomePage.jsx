import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useAuth } from '../context/AuthContext';
import { formatTime } from '../utils/date';
import {
  CheckCheck,
  ShieldCheck,
  MessageSquare,
  Image as ImageIcon,
  Users,
  ArrowRight,
  Send,
  RotateCcw,
} from 'lucide-react';

export const HomePage = () => {
  const { isAuthenticated } = useAuth();

  const [demoMessages, setDemoMessages] = useState([
    {
      id: 1,
      sender: 'Minh Anh',
      isMe: false,
      text: 'Tối nay 8h nhóm mình chốt lại lịch đi cà phê cuối tuần nhé.',
      time: '10:42',
      reactions: ['👍'],
    },
    {
      id: 2,
      sender: 'Bạn',
      isMe: true,
      text: 'Ok nhé, mình gửi luôn ảnh menu quán mới qua đây cho mọi người chọn trước.',
      time: '10:43',
      reactions: ['❤️'],
    },
    {
      id: 3,
      sender: 'Minh Anh',
      isMe: false,
      text: 'Nhanh gọn quá, thấy rõ bên máy mình rồi!',
      time: '10:44',
      reactions: [],
    },
  ]);

  const [demoInput, setDemoInput] = useState('');

  const handleSendDemoMessage = (e) => {
    e?.preventDefault();
    if (!demoInput.trim()) return;

    const newMsg = {
      id: Date.now(),
      sender: 'Bạn',
      isMe: true,
      text: demoInput.trim(),
      time: formatTime(new Date()),
      reactions: [],
    };

    setDemoMessages((prev) => [...prev, newMsg]);
    setDemoInput('');
  };

  const handleDemoReact = (msgId, emoji) => {
    setDemoMessages((prev) =>
      prev.map((m) => {
        if (m.id === msgId) {
          const exists = m.reactions.includes(emoji);
          return {
            ...m,
            reactions: exists ? m.reactions.filter((r) => r !== emoji) : [...m.reactions, emoji],
          };
        }
        return m;
      })
    );
  };

  const capabilities = [
    {
      icon: MessageSquare,
      title: 'Tin nhắn phản hồi tức thì',
      desc: 'Hiển thị trạng thái đang soạn, trạng thái đã nhận/đã xem và đồng bộ ngay trên mọi thiết bị đang mở.',
    },
    {
      icon: ImageIcon,
      title: 'Chia sẻ ảnh độ phân giải gốc',
      desc: 'Tải ảnh trực tiếp trong khung chat, xem phóng to toàn màn hình không vỡ nét hay trôi mất dòng đang đọc.',
    },
    {
      icon: RotateCcw,
      title: 'Thu hồi & xóa hai chế độ',
      desc: 'Thu hồi tin nhắn lỡ gửi ở cả hai phía hoặc xóa gọn khỏi lịch sử trò chuyện riêng của bạn bất kỳ lúc nào.',
    },
    {
      icon: Users,
      title: 'Quản lý bạn bè rõ ràng',
      desc: 'Tìm kiếm theo tên hoặc username, gửi/duyệt lời mời kết bạn và bắt đầu nhắn riêng chỉ với một lần bấm.',
    },
  ];

  return (
    <div style={{ minHeight: '100dvh', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* 1. HERO SECTION */}
      <section
        style={{
          padding: '64px 24px 72px',
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <div
          style={{
            maxWidth: '1180px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          {/* Left Copy */}
          <div>
            <p
              style={{
                fontSize: '0.82rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: 'var(--primary)',
                marginBottom: '14px',
              }}
            >
              Nhắn tin thời gian thực trên nền web
            </p>

            <h1
              style={{
                fontSize: 'clamp(2.2rem, 4.2vw, 3.35rem)',
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
                marginBottom: '18px',
              }}
            >
              Trò chuyện riêng tư, rõ nét và liền mạch với bạn bè.
            </h1>

            <p
              style={{
                fontSize: '1.08rem',
                color: 'var(--text-muted)',
                lineHeight: 1.65,
                marginBottom: '28px',
                maxWidth: '520px',
              }}
            >
              Bondly giữ mọi cuộc hội thoại gọn gàng trong một giao diện nhanh, dễ đọc — từ gửi tin nhắn văn bản, chia sẻ ảnh, thả biểu cảm đến quản lý danh sách bạn bè.
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '20px',
              }}
            >
              <Link
                to={isAuthenticated ? '/chat' : '/register'}
                className="btn btn-primary"
                style={{ height: '46px', padding: '0 22px', fontSize: '0.96rem' }}
              >
                <span>{isAuthenticated ? 'Mở hộp thoại chat' : 'Tạo tài khoản miễn phí'}</span>
                <ArrowRight size={17} strokeWidth={2.2} />
              </Link>

              <Link
                to="/explore"
                className="btn btn-secondary"
                style={{ height: '46px', padding: '0 20px', fontSize: '0.96rem' }}
              >
                <span>Khám phá cộng đồng</span>
              </Link>
            </div>

            <p style={{ fontSize: '0.86rem', color: 'var(--text-subtle)' }}>
              Đồng bộ tức thì · Gửi lại khi mất mạng · Hỗ trợ giao diện Sáng & Tối
            </p>
          </div>

          {/* Right Live Interactive Product Frame */}
          <div
            style={{
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-xl)',
              overflow: 'hidden',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            {/* App Frame Top Bar */}
            <div
              style={{
                padding: '14px 18px',
                backgroundColor: 'var(--bg-surface)',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ position: 'relative' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--primary)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                    }}
                  >
                    MA
                  </div>
                  <span className="online-dot" style={{ position: 'absolute', bottom: 0, right: 0 }} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                    Minh Anh
                  </h4>
                  <span style={{ fontSize: '0.78rem', color: 'var(--online)', fontWeight: 600 }}>
                    Đang hoạt động
                  </span>
                </div>
              </div>

              <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: 600 }}>
                Bản xem thử tương tác
              </span>
            </div>

            {/* Messages Thread */}
            <div
              style={{
                padding: '18px',
                height: '300px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                backgroundColor: 'var(--bg-app)',
              }}
            >
              {demoMessages.map((msg) => (
                <div
                  key={msg.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: msg.isMe ? 'flex-end' : 'flex-start',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      flexDirection: msg.isMe ? 'row-reverse' : 'row',
                      maxWidth: '88%',
                    }}
                  >
                    <div
                      style={{
                        padding: '10px 14px',
                        borderRadius: msg.isMe ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                        backgroundColor: msg.isMe ? 'var(--msg-sent-bg)' : 'var(--msg-received-bg)',
                        color: msg.isMe ? 'var(--msg-sent-color)' : 'var(--msg-received-color)',
                        border: msg.isMe ? 'var(--msg-sent-border)' : 'var(--msg-received-border)',
                        boxShadow: 'var(--shadow-sm)',
                        fontSize: '0.92rem',
                        lineHeight: 1.45,
                        position: 'relative',
                      }}
                    >
                      <p style={{ margin: 0 }}>{msg.text}</p>

                      {msg.reactions.length > 0 && (
                        <div
                          style={{
                            position: 'absolute',
                            bottom: '-10px',
                            right: msg.isMe ? '8px' : 'auto',
                            left: msg.isMe ? 'auto' : '8px',
                            backgroundColor: 'var(--bg-surface)',
                            borderRadius: '9999px',
                            padding: '1px 7px',
                            display: 'flex',
                            gap: '3px',
                            border: '1px solid var(--border-color)',
                            boxShadow: 'var(--shadow-sm)',
                            fontSize: '0.78rem',
                          }}
                        >
                          {msg.reactions.map((r, i) => (
                            <span key={i}>{r}</span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '3px', flexShrink: 0 }}>
                      {['❤️', '👍'].map((em) => (
                        <button
                          key={em}
                          type="button"
                          onClick={() => handleDemoReact(msg.id, em)}
                          className="btn-icon"
                          style={{
                            width: '26px',
                            height: '26px',
                            fontSize: '0.78rem',
                            borderRadius: '9999px',
                          }}
                          aria-label={`Thả cảm xúc ${em}`}
                        >
                          {em}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.72rem',
                      color: 'var(--text-subtle)',
                      marginTop: msg.reactions.length > 0 ? '12px' : '4px',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    <span>{msg.time}</span>
                    {msg.isMe && <CheckCheck size={12} color="var(--sketch-blue)" />}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Input */}
            <form
              onSubmit={handleSendDemoMessage}
              style={{
                padding: '12px 14px',
                backgroundColor: 'var(--bg-surface)',
                borderTop: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <input
                type="text"
                className="form-input"
                placeholder="Gõ thử một tin nhắn vào đây..."
                value={demoInput}
                onChange={(e) => setDemoInput(e.target.value)}
                style={{ height: '40px' }}
              />
              <button type="submit" className="btn btn-primary" style={{ height: '40px', padding: '0 16px' }}>
                <Send size={15} />
                <span>Gửi</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT CAPABILITIES */}
      <section style={{ padding: '72px 24px', maxWidth: '1180px', margin: '0 auto', width: '100%' }}>
        <div style={{ marginBottom: '40px', maxWidth: '640px' }}>
          <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.25rem)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '10px' }}>
            Tập trung vào trải nghiệm hội thoại hằng ngày
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.6 }}>
            Mọi chi tiết từ vị trí cuộn khi mở lại đoạn chat, gửi lại tin lỗi cho tới tìm kiếm bạn bè đều được tối ưu để dùng mượt mà như ứng dụng nhắn tin chuyên nghiệp.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '20px',
          }}
        >
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="sketch-card" style={{ padding: '26px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '16px',
                  }}
                >
                  <Icon size={20} strokeWidth={2.2} />
                </div>
                <h3 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: '8px' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '0.94rem' }}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. CLOSING CTA BAND */}
      <section style={{ padding: '16px 24px 72px' }}>
        <div
          style={{
            maxWidth: '1180px',
            margin: '0 auto',
            padding: '44px 36px',
            borderRadius: 'var(--radius-lg)',
            backgroundColor: '#18181b',
            color: '#ffffff',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
          }}
        >
          <div style={{ maxWidth: '580px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.84rem', color: '#a1a1aa', marginBottom: '10px', fontWeight: 600 }}>
              <ShieldCheck size={16} color="#e14942" />
              <span>Bảo mật phiên đăng nhập với JWT & xác thực email OTP</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
              Bắt đầu cuộc trò chuyện đầu tiên trên Bondly
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.6, color: '#d4d4d8', margin: 0 }}>
              Đăng ký nhanh trong vài giây và mời bạn bè tham gia ngay từ trình duyệt.
            </p>
          </div>

          <Link
            to={isAuthenticated ? '/chat' : '/register'}
            className="btn btn-primary"
            style={{ height: '46px', padding: '0 24px', fontSize: '0.96rem' }}
          >
            <span>{isAuthenticated ? 'Vào trang trò chuyện' : 'Đăng ký miễn phí'}</span>
            <ArrowRight size={17} strokeWidth={2.2} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
