import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SoundboardWidget from '../components/common/SoundboardWidget';
import { useAuth } from '../context/AuthContext';
import { formatTime } from '../utils/date';
import { 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  MessageSquare, 
  Smile, 
  Volume2, 
  Users, 
  Flame, 
  CheckCircle2, 
  ArrowRight, 
  Send, 
  RotateCcw,
  Layers,
  Activity,
  Heart,
  CheckCheck,
  PenTool,
  Bookmark
} from 'lucide-react';

export const HomePage = () => {
  const { isAuthenticated } = useAuth();

  // Demo simulator state - realistic conversation between teammates
  const [demoMessages, setDemoMessages] = useState([
    {
      id: 1,
      sender: 'Hoàng Minh',
      isMe: false,
      text: 'Chào bạn! Bondly kết nối bạn bè thời gian thực với độ trễ phản hồi cực thấp 🚀',
      time: '10:42',
      reactions: ['🔥', '🚀'],
    },
    {
      id: 2,
      sender: 'Bạn',
      isMe: true,
      text: 'Giao diện Sketchbook vẽ tay nhìn siêu ấn tượng, có cả âm thanh Web Audio và thả cảm xúc nữa! ✏️',
      time: '10:43',
      reactions: ['❤️'],
    },
    {
      id: 3,
      sender: 'Hoàng Minh',
      isMe: false,
      text: 'Đúng rồi! Cơ chế Draft Conversation giúp tạo cuộc trò chuyện tức thì không lo rác database.',
      time: '10:44',
      reactions: ['💯'],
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

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* 1. HERO SECTION */}
      <section
        style={{
          position: 'relative',
          padding: '70px 24px 50px',
          overflow: 'hidden',
        }}
      >
        <div style={{ maxWidth: '1160px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          {/* Sketch Pill Badge */}
          <div
            className="animate-fade-in"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 18px',
              borderRadius: 'var(--radius-wobbly-pill)',
              backgroundColor: 'var(--sketch-yellow)',
              border: '2px solid var(--border-color)',
              boxShadow: '2px 2px 0px var(--shadow-color)',
              color: 'var(--sketch-yellow-text)',
              fontSize: '0.95rem',
              fontWeight: 800,
              fontFamily: 'var(--font-sketch)',
              marginBottom: '24px',
              transform: 'rotate(-1.5deg)',
            }}
          >
            <PenTool size={16} strokeWidth={2.5} />
            <span>Bondly Social • Sketch Edition v2.0</span>
          </div>

          {/* Heading */}
          <h1
            style={{
              fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
              fontWeight: 900,
              lineHeight: 1.15,
              letterSpacing: '-0.5px',
              marginBottom: '20px',
              fontFamily: 'var(--font-heading)',
            }}
          >
            Trò Chuyện Thời Gian Thực <br />
            <span className="sketch-highlight" style={{ display: 'inline-block', transform: 'rotate(-0.5deg)', marginTop: '6px' }}>
              Nét Vẽ Tức Thì, Không Độ Trễ
            </span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
              color: 'var(--text-muted)',
              maxWidth: '780px',
              margin: '0 auto 36px',
              lineHeight: 1.6,
              fontFamily: 'var(--font-sketch)',
            }}
          >
            Kết nối bạn bè và ghi chú ý tưởng qua nền tảng WebSockets hai chiều phong cách sổ tay vẽ tay thủ công. Gửi ảnh, thả cảm xúc sticker, thu hồi tin nhắn và hòa âm Web Audio sống động.
          </p>

          {/* CTA Buttons */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '18px',
              marginBottom: '48px',
            }}
          >
            <Link
              to={isAuthenticated ? '/chat' : '/register'}
              className="btn btn-primary"
              style={{
                height: '52px',
                padding: '0 32px',
                fontSize: '1.15rem',
                textDecoration: 'none',
              }}
            >
              <MessageSquare size={20} strokeWidth={2.5} />
              <span>{isAuthenticated ? 'Vào Bàn Trò Chuyện' : 'Tạo Trang Sổ Miễn Phí'}</span>
              <ArrowRight size={20} strokeWidth={2.5} />
            </Link>

            <Link
              to="/explore"
              className="btn btn-secondary"
              style={{
                height: '52px',
                padding: '0 28px',
                fontSize: '1.15rem',
                textDecoration: 'none',
              }}
            >
              <Users size={20} strokeWidth={2.5} />
              <span>Khám Phá Kênh Bạn Bè</span>
            </Link>
          </div>

          {/* Metrics Bar: Tilted Paper Sticky Notes */}
          <div
            style={{
              maxWidth: '960px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px',
              textAlign: 'center',
            }}
          >
            <div
              className="sketch-card"
              style={{
                padding: '18px 20px',
                backgroundColor: 'var(--bg-surface)',
                transform: 'rotate(-1.5deg)',
                position: 'relative',
              }}
            >
              <div className="sketch-tape"></div>
              <div style={{ fontSize: '2.1rem', fontWeight: 900, color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>&lt; 15ms</div>
              <div style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)', fontWeight: 700, marginTop: '2px' }}>Độ Trễ WebSocket</div>
            </div>

            <div
              className="sketch-card"
              style={{
                padding: '18px 20px',
                backgroundColor: 'var(--bg-surface)',
                transform: 'rotate(1.5deg)',
                position: 'relative',
              }}
            >
              <div className="sketch-tape"></div>
              <div style={{ fontSize: '2.1rem', fontWeight: 900, color: 'var(--online)', fontFamily: 'var(--font-heading)' }}>100%</div>
              <div style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)', fontWeight: 700, marginTop: '2px' }}>Realtime Hai Chiều</div>
            </div>

            <div
              className="sketch-card"
              style={{
                padding: '18px 20px',
                backgroundColor: 'var(--bg-surface)',
                transform: 'rotate(-1deg)',
                position: 'relative',
              }}
            >
              <div className="sketch-tape"></div>
              <div style={{ fontSize: '2.1rem', fontWeight: 900, color: 'var(--sketch-blue)', fontFamily: 'var(--font-heading)' }}>99.98%</div>
              <div style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)', fontWeight: 700, marginTop: '2px' }}>Uptime Máy Chủ</div>
            </div>

            <div
              className="sketch-card"
              style={{
                padding: '18px 20px',
                backgroundColor: 'var(--bg-surface)',
                transform: 'rotate(2deg)',
                position: 'relative',
              }}
            >
              <div className="sketch-tape"></div>
              <div style={{ fontSize: '2.1rem', fontWeight: 900, color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>0ms</div>
              <div style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)', fontWeight: 700, marginTop: '2px' }}>Tải Lại Trang (SPA)</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE DEMO SIMULATOR: Spiral Notebook Style */}
      <section
        style={{
          padding: '60px 24px',
          backgroundColor: 'var(--bg-subtle)',
          borderTop: '2.5px dashed var(--border-color)',
          borderBottom: '2.5px dashed var(--border-color)',
        }}
      >
        <div style={{ maxWidth: '980px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <span
              style={{
                fontSize: '0.9rem',
                fontWeight: 800,
                color: 'var(--primary)',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontFamily: 'var(--font-sketch)',
              }}
            >
              ✏️ Bàn Trải Nghiệm Trực Tiếp
            </span>
            <h2 style={{ fontSize: '2.4rem', fontWeight: 900, marginTop: '6px', fontFamily: 'var(--font-heading)' }}>
              Thử Nghiệm <span className="sketch-highlight">Bondly Simulator</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginTop: '6px', fontFamily: 'var(--font-sketch)' }}>
              Hãy thử gõ tin nhắn vào khung sổ bên dưới và thả các biểu tượng sticker cảm xúc
            </p>
          </div>

          {/* Interactive Chat Window: Notebook Sheet */}
          <div
            className="sketch-card"
            style={{
              borderRadius: 'var(--radius-wobbly-md)',
              border: '2.5px solid var(--border-color)',
              boxShadow: 'var(--shadow-xl)',
              overflow: 'hidden',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            {/* Header with Tape */}
            <div
              style={{
                padding: '16px 24px',
                backgroundColor: 'var(--bg-sidebar)',
                borderBottom: '2px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ position: 'relative' }}>
                  <img
                    src="https://ui-avatars.com/api/?name=Hoang+Minh&background=ff4d4d&color=fff"
                    alt="Hoàng Minh"
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: 'var(--radius-wobbly-sm)',
                      border: '2px solid var(--border-color)',
                    }}
                  />
                  <span className="online-dot" style={{ position: 'absolute', bottom: '-2px', right: '-2px' }} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', fontFamily: 'var(--font-heading)', margin: 0 }}>
                    Hoàng Minh
                  </h4>
                  <span style={{ fontSize: '0.85rem', color: 'var(--online)', fontWeight: 700, fontFamily: 'var(--font-sketch)' }}>
                    🟢 Đang trực tuyến
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: 'var(--radius-wobbly-pill)',
                    background: 'var(--sketch-yellow)',
                    border: '1.5px solid var(--border-color)',
                    boxShadow: '1px 1px 0 var(--shadow-color)',
                    color: 'var(--sketch-yellow-text)',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    fontFamily: 'var(--font-sketch)',
                  }}
                >
                  ⚡ Socket.IO Connected
                </span>
              </div>
            </div>

            {/* Messages Area */}
            <div
              style={{
                padding: '28px',
                minHeight: '280px',
                maxHeight: '360px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                backgroundColor: 'var(--bg-app)',
                backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.08) 1.5px, transparent 1.5px)',
                backgroundSize: '24px 24px',
              }}
            >
              {demoMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="animate-bubble-pop"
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
                      gap: '10px',
                      flexDirection: msg.isMe ? 'row-reverse' : 'row',
                      maxWidth: '85%',
                    }}
                  >
                    <div
                      style={{
                        padding: '12px 18px',
                        borderRadius: msg.isMe ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                        backgroundColor: msg.isMe ? 'var(--msg-sent-bg)' : 'var(--msg-received-bg)',
                        color: msg.isMe ? 'var(--msg-sent-color)' : 'var(--msg-received-color)',
                        border: msg.isMe ? 'var(--msg-sent-border)' : 'var(--msg-received-border)',
                        boxShadow: 'var(--shadow-sm)',
                        fontFamily: 'var(--font-sketch)',
                        fontSize: '1.05rem',
                        lineHeight: 1.45,
                        position: 'relative',
                        transform: msg.isMe ? 'rotate(-0.8deg)' : 'rotate(0.6deg)',
                      }}
                    >
                      <p style={{ margin: 0, fontWeight: 600 }}>{msg.text}</p>

                      {/* Emoji Reactions Stamp */}
                      {msg.reactions.length > 0 && (
                        <div
                          style={{
                            position: 'absolute',
                            bottom: '-12px',
                            right: msg.isMe ? '8px' : 'auto',
                            left: msg.isMe ? 'auto' : '8px',
                            backgroundColor: 'var(--bg-surface)',
                            borderRadius: 'var(--radius-wobbly-pill)',
                            padding: '2px 8px',
                            display: 'flex',
                            gap: '4px',
                            border: '1.5px solid var(--border-color)',
                            boxShadow: '1px 1px 0 var(--border-color)',
                            fontSize: '0.85rem',
                          }}
                        >
                          {msg.reactions.map((r, i) => (
                            <span key={i}>{r}</span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Quick Reactions Stamp Picker */}
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {['❤️', '🔥', '👍'].map((em) => (
                        <button
                          key={em}
                          onClick={() => handleDemoReact(msg.id, em)}
                          className="btn-icon"
                          style={{
                            width: '28px',
                            height: '28px',
                            fontSize: '0.95rem',
                            padding: 0,
                            border: '1.5px solid var(--border-color)',
                            boxShadow: '1px 1px 0 var(--border-color)',
                            backgroundColor: 'var(--bg-surface)',
                          }}
                          aria-label={`Thả cảm xúc ${em}`}
                        >
                          {em}
                        </button>
                      ))}
                    </div>
                  </div>

                  <span style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', marginTop: '6px', fontFamily: 'var(--font-sketch)' }}>
                    {msg.time}
                  </span>
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSendDemoMessage}
              style={{
                padding: '16px 20px',
                backgroundColor: 'var(--bg-surface)',
                borderTop: '2px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <input
                type="text"
                className="form-input"
                placeholder="Viết một nét ghi chú vào sổ..."
                value={demoInput}
                onChange={(e) => setDemoInput(e.target.value)}
                style={{ height: '46px' }}
              />
              <button type="submit" className="btn btn-primary" style={{ height: '46px', padding: '0 24px' }}>
                <Send size={18} strokeWidth={2.5} />
                <span>Gửi</span>
              </button>
            </form>
          </div>

          {/* Soundboard Widget */}
          <SoundboardWidget />
        </div>
      </section>

      {/* 3. CORE FEATURES PINBOARD */}
      <section style={{ padding: '80px 24px', maxWidth: '1240px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span
            style={{
              fontSize: '0.9rem',
              fontWeight: 800,
              color: 'var(--primary)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontFamily: 'var(--font-sketch)',
            }}
          >
            📌 Bảng Ghim Tính Năng
          </span>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 900, marginTop: '6px', fontFamily: 'var(--font-heading)' }}>
            Thiết Kế Cho Trải Nghiệm Giao Tiếp Hoàn Hảo
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '680px', margin: '10px auto 0', fontFamily: 'var(--font-sketch)' }}>
            Tích hợp toàn diện các công nghệ tiên tiến từ CSDL MongoDB, WebSockets tới phong cách vẽ tay thủ công
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '30px',
          }}
        >
          {/* Card 1 */}
          <div className="sketch-card" style={{ padding: '32px', position: 'relative' }}>
            <div className="sketch-pin"></div>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-wobbly-sm)',
                background: 'var(--primary-light)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--border-color)',
                boxShadow: '2px 2px 0 var(--border-color)',
                marginBottom: '18px',
              }}
            >
              <Zap size={24} strokeWidth={2.5} />
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
              WebSocket Hai Chiều Siêu Tốc
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '1rem', fontFamily: 'var(--font-sketch)' }}>
              Kiến trúc Socket.IO Engine phát sóng trực tiếp sự kiện gõ phím (typing), đã đọc (read receipt) và danh sách trực tuyến tức thời.
            </p>
          </div>

          {/* Card 2 */}
          <div className="sketch-card" style={{ padding: '32px', position: 'relative' }}>
            <div className="sketch-pin"></div>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-wobbly-sm)',
                background: 'var(--sketch-green-light)',
                color: 'var(--online)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--border-color)',
                boxShadow: '2px 2px 0 var(--border-color)',
                marginBottom: '18px',
              }}
            >
              <MessageSquare size={24} strokeWidth={2.5} />
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
              Hội Thoại Thông Minh (Lazy Draft)
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '1rem', fontFamily: 'var(--font-sketch)' }}>
              Cơ chế tạo đoạn chat nháp linh hoạt: CSDL chỉ tạo hội thoại khi có tin nhắn đầu tiên phát sinh, giữ cho dữ liệu luôn tối ưu.
            </p>
          </div>

          {/* Card 3 */}
          <div className="sketch-card" style={{ padding: '32px', position: 'relative' }}>
            <div className="sketch-pin"></div>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-wobbly-sm)',
                background: 'var(--sketch-yellow)',
                color: 'var(--sketch-yellow-text)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--border-color)',
                boxShadow: '2px 2px 0 var(--shadow-color)',
                marginBottom: '18px',
              }}
            >
              <RotateCcw size={24} strokeWidth={2.5} />
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
              Thu Hồi & Sticker Cảm Xúc
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '1rem', fontFamily: 'var(--font-sketch)' }}>
              Thu hồi tin nhắn an toàn cùng hệ thống thả Emoji đa dạng (❤️, 👍, 😂, 🔥) cập nhật tức thì trên mọi thiết bị tham gia.
            </p>
          </div>

          {/* Card 4 */}
          <div className="sketch-card" style={{ padding: '32px', position: 'relative' }}>
            <div className="sketch-pin"></div>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-wobbly-sm)',
                background: 'var(--sketch-blue-light)',
                color: 'var(--sketch-blue)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--border-color)',
                boxShadow: '2px 2px 0 var(--border-color)',
                marginBottom: '18px',
              }}
            >
              <Volume2 size={24} strokeWidth={2.5} />
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
              Âm Thanh Web Audio Tinh Tế
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '1rem', fontFamily: 'var(--font-sketch)' }}>
              Tự động tổng hợp âm thanh thông báo qua Web Audio API không phụ thuộc vào file MP3 tĩnh, cho tiếng chuông thanh thoát, không giật lag.
            </p>
          </div>

          {/* Card 5 */}
          <div className="sketch-card" style={{ padding: '32px', position: 'relative' }}>
            <div className="sketch-pin"></div>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-wobbly-sm)',
                background: 'var(--bg-subtle)',
                color: 'var(--text-main)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--border-color)',
                boxShadow: '2px 2px 0 var(--border-color)',
                marginBottom: '18px',
              }}
            >
              <Users size={24} strokeWidth={2.5} />
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
              Quản Lý Bạn Bè & Vòng Tròn Kết Nối
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '1rem', fontFamily: 'var(--font-sketch)' }}>
              Hệ thống lời mời kết bạn đa trạng thái (Đã gửi, Đã nhận, Chấp nhận, Hủy kết bạn) cùng tìm kiếm tức thời trên thanh menu.
            </p>
          </div>

          {/* Card 6 */}
          <div className="sketch-card" style={{ padding: '32px', position: 'relative' }}>
            <div className="sketch-pin"></div>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-wobbly-sm)',
                background: 'var(--primary-light)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--border-color)',
                boxShadow: '2px 2px 0 var(--border-color)',
                marginBottom: '18px',
              }}
            >
              <ShieldCheck size={24} strokeWidth={2.5} />
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
              Bảo Mật Phân Tầng & JWT
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '1rem', fontFamily: 'var(--font-sketch)' }}>
              Xác thực chặt chẽ với JWT qua Cookie HttpOnly và Header Authorization, bảo vệ tối đa dữ liệu cá nhân của người dùng.
            </p>
          </div>
        </div>
      </section>

      {/* 4. CTA BANNER: Pinned Notice Paper */}
      <section style={{ padding: '60px 24px 80px' }}>
        <div
          className="sketch-card"
          style={{
            maxWidth: '960px',
            margin: '0 auto',
            padding: '50px 36px',
            textAlign: 'center',
            backgroundColor: 'var(--sketch-yellow)',
            color: 'var(--sketch-yellow-text)',
            border: '2.5px solid var(--border-color)',
            boxShadow: 'var(--shadow-lg)',
            position: 'relative',
            transform: 'rotate(-0.8deg)',
          }}
        >
          <div className="sketch-tape"></div>

          <h2 style={{ fontSize: '2.4rem', fontWeight: 900, marginBottom: '14px', fontFamily: 'var(--font-heading)', color: 'var(--sketch-yellow-text)' }}>
            Sẵn Sàng Trải Nghiệm <span style={{ textDecoration: 'underline wavy #ff4d4d' }}>Bondly Sketchbook</span> Ngay?
          </h2>
          <p style={{ fontSize: '1.15rem', maxWidth: '620px', margin: '0 auto 30px', lineHeight: 1.6, fontFamily: 'var(--font-sketch)', color: 'var(--sketch-yellow-text)' }}>
            Gia nhập cộng đồng người dùng và cùng trò chuyện với tốc độ cực nhanh trong không gian sổ tay vẽ tay mộc mạc.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link
              to={isAuthenticated ? '/chat' : '/register'}
              className="btn btn-primary"
              style={{ height: '50px', padding: '0 32px', fontSize: '1.1rem', textDecoration: 'none' }}
            >
              <span>{isAuthenticated ? 'Mở Hộp Chat Ngay' : 'Đăng Ký Sổ Tay Miễn Phí'}</span>
              <ArrowRight size={20} strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
