import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { 
  Cpu, 
  Zap, 
  ShieldCheck, 
  Database, 
  Volume2, 
  Activity, 
  Layers, 
  CheckCircle2, 
  ArrowRight,
  Server,
  Lock,
  Radio,
  PenTool
} from 'lucide-react';

export const FeaturesPage = () => {
  const socketEvents = [
    { event: 'send_message', direction: 'Client ➔ Server', payload: '{ receiverId, text, media, conversationId }', desc: 'Gửi tin nhắn kèm nội dung hoặc đính kèm ảnh đa phương tiện' },
    { event: 'receive_message', direction: 'Server ➔ Client', payload: '{ message, conversationId }', desc: 'Phát sóng tin nhắn tới người nhận hoặc các tab khác của người gửi' },
    { event: 'typing / stop_typing', direction: 'Hai chiều', payload: '{ receiverId, conversationId }', desc: 'Hiển thị trạng thái đang soạn tin nhắn với debounce 2000ms' },
    { event: 'mark_as_read', direction: 'Client ➔ Server', payload: '{ conversationId, senderId }', desc: 'Cập nhật trạng thái đã xem và reset huy hiệu tin nhắn chưa đọc' },
    { event: 'recall_message', direction: 'Hai chiều', payload: '{ messageId, receiverId, conversationId }', desc: 'Thu hồi tin nhắn an toàn đã gửi phía cả 2 đầu người dùng' },
    { event: 'react_message', direction: 'Hai chiều', payload: '{ messageId, emoji, conversationId }', desc: 'Thả cảm xúc Emoji tương tác (❤️, 👍, 😂, 🔥, 🎉)' },
    { event: 'get_online_users', direction: 'Server ➔ Client', payload: 'Array<userId>', desc: 'Danh sách toàn bộ người dùng đang online thời gian thực' },
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* Hero Header */}
      <section
        style={{
          padding: '70px 24px 50px',
          textAlign: 'center',
          backgroundColor: 'var(--bg-subtle)',
          borderBottom: '2.5px dashed var(--border-color)',
        }}
      >
        <div style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: 'var(--radius-wobbly-pill)',
              backgroundColor: 'var(--sketch-yellow)',
              border: '2px solid var(--border-color)',
              boxShadow: '2px 2px 0 var(--shadow-color)',
              color: 'var(--sketch-yellow-text)',
              fontSize: '0.95rem',
              fontWeight: 800,
              fontFamily: 'var(--font-sketch)',
              marginBottom: '16px',
              transform: 'rotate(1deg)',
            }}
          >
            <Cpu size={18} strokeWidth={2.5} />
            <span>Sổ Tay Kỹ Thuật & Sơ Đồ Kiến Trúc</span>
          </div>

          <h1 style={{ fontSize: '2.7rem', fontWeight: 900, marginBottom: '14px', fontFamily: 'var(--font-heading)' }}>
            Sức Mạnh Kỹ Thuật Đằng Sau <span className="sketch-highlight">Bondly</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', lineHeight: 1.6, fontFamily: 'var(--font-sketch)' }}>
            Khám phá chi tiết kiến trúc WebSocket phân tán, tối ưu hóa CSDL MongoDB Indexing, tổng hợp âm thanh Web Audio và cơ chế bảo mật đa tầng.
          </p>
        </div>
      </section>

      {/* Main Content Sections */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 24px', flex: 1, width: '100%' }}>
        {/* 1. Architecture Flow */}
        <section style={{ marginBottom: '80px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'var(--font-heading)' }}>
              1. Sơ Đồ Luồng Dữ Liệu Realtime
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginTop: '6px', fontFamily: 'var(--font-sketch)' }}>
              Quy trình gửi nhận tin nhắn với thời gian trễ dưới 15ms qua bút vẽ kỹ thuật
            </p>
          </div>

          <div
            className="sketch-card"
            style={{
              padding: '36px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '24px',
              alignItems: 'center',
              textAlign: 'center',
              position: 'relative',
            }}
          >
            <div className="sketch-tape"></div>

            <div
              style={{
                padding: '24px 18px',
                backgroundColor: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-wobbly-sm)',
                border: '2px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)',
                transform: 'rotate(-1deg)',
              }}
            >
              <Radio size={36} color="var(--primary)" strokeWidth={2.5} style={{ marginBottom: '12px' }} />
              <h4 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-heading)' }}>
                1. Client Gửi Socket
              </h4>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)', lineHeight: 1.4 }}>
                Client phát sự kiện <code>send_message</code> qua kết nối WebSocket đã chứng thực JWT.
              </p>
            </div>

            <div
              style={{
                padding: '24px 18px',
                backgroundColor: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-wobbly-sm)',
                border: '2px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)',
                transform: 'rotate(1deg)',
              }}
            >
              <Server size={36} color="var(--online)" strokeWidth={2.5} style={{ marginBottom: '12px' }} />
              <h4 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-heading)' }}>
                2. Socket Gateway
              </h4>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)', lineHeight: 1.4 }}>
                Server Express + Socket.IO tiếp nhận, giải mã User token và xác thực quyền hạn.
              </p>
            </div>

            <div
              style={{
                padding: '24px 18px',
                backgroundColor: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-wobbly-sm)',
                border: '2px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)',
                transform: 'rotate(-1.5deg)',
              }}
            >
              <Database size={36} color="#f59e0b" strokeWidth={2.5} style={{ marginBottom: '12px' }} />
              <h4 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-heading)' }}>
                3. MongoDB Persistence
              </h4>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)', lineHeight: 1.4 }}>
                Lưu tin nhắn vào CSDL, cập nhật lastMessage và số đếm unreadCounts tối ưu Indexing.
              </p>
            </div>

            <div
              style={{
                padding: '24px 18px',
                backgroundColor: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-wobbly-sm)',
                border: '2px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)',
                transform: 'rotate(1.5deg)',
              }}
            >
              <Zap size={36} color="var(--sketch-blue)" strokeWidth={2.5} style={{ marginBottom: '12px' }} />
              <h4 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-heading)' }}>
                4. Broadcast Tức Thì
              </h4>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)', lineHeight: 1.4 }}>
                Gửi sự kiện <code>receive_message</code> tới toàn bộ socket đang mở của người nhận.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Socket Event Specs Table */}
        <section style={{ marginBottom: '80px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'var(--font-heading)' }}>
              2. Bảng Đặc Tả Sự Kiện WebSocket (Specs)
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginTop: '6px', fontFamily: 'var(--font-sketch)' }}>
              Danh sách chi tiết các API events tương tác thời gian thực
            </p>
          </div>

          <div
            className="sketch-card"
            style={{
              padding: '24px',
              borderRadius: 'var(--radius-wobbly-md)',
              border: '2.5px solid var(--border-color)',
              boxShadow: 'var(--shadow-lg)',
              overflowX: 'auto',
            }}
          >
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '700px' }}>
              <thead>
                <tr style={{ borderBottom: '2.5px dashed var(--border-color)', fontFamily: 'var(--font-heading)', fontSize: '1.1rem' }}>
                  <th style={{ padding: '14px 16px', color: 'var(--text-main)' }}>Tên Sự Kiện</th>
                  <th style={{ padding: '14px 16px', color: 'var(--text-main)' }}>Chiều Dữ Liệu</th>
                  <th style={{ padding: '14px 16px', color: 'var(--text-main)' }}>Payload Cấu Trúc</th>
                  <th style={{ padding: '14px 16px', color: 'var(--text-main)' }}>Mô Tả Chức Năng</th>
                </tr>
              </thead>
              <tbody style={{ fontFamily: 'var(--font-sketch)', fontSize: '1.05rem' }}>
                {socketEvents.map((ev, idx) => (
                  <tr
                    key={ev.event}
                    style={{
                      borderBottom: idx === socketEvents.length - 1 ? 'none' : '1px dashed var(--border-color)',
                    }}
                  >
                    <td style={{ padding: '14px 16px', fontWeight: 800, color: 'var(--primary)' }}>
                      <code>{ev.event}</code>
                    </td>
                    <td style={{ padding: '14px 16px', fontWeight: 700 }}>
                      <span
                        style={{
                          padding: '3px 8px',
                          borderRadius: 'var(--radius-wobbly-pill)',
                          border: '1.5px solid var(--border-color)',
                          backgroundColor: 'var(--bg-subtle)',
                          fontSize: '0.85rem',
                        }}
                      >
                        {ev.direction}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      {ev.payload}
                    </td>
                    <td style={{ padding: '14px 16px', color: 'var(--text-main)', lineHeight: 1.4 }}>
                      {ev.desc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. Deep Dive Specs Grid */}
        <section>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'var(--font-heading)' }}>
              3. Tối Ưu Hóa & Bảo Mật Chuyên Sâu
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginTop: '6px', fontFamily: 'var(--font-sketch)' }}>
              Các giải pháp cốt lõi đảm bảo hiệu năng và tính ổn định cao
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '28px',
            }}
          >
            <div className="sketch-card" style={{ padding: '30px', position: 'relative' }}>
              <div className="sketch-pin"></div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '10px', fontFamily: 'var(--font-heading)' }}>
                🍃 Tối Ưu Hóa MongoDB Indexing
              </h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.5, fontSize: '1rem', fontFamily: 'var(--font-sketch)' }}>
                Tất cả các truy vấn tin nhắn đều được lập chỉ mục kép <code>compound index: &#123; conversationId: 1, createdAt: -1 &#125;</code> giúp truy xuất lịch sử chat chỉ mất dưới 5ms ngay cả với hàng triệu bản ghi.
              </p>
            </div>

            <div className="sketch-card" style={{ padding: '30px', position: 'relative' }}>
              <div className="sketch-pin"></div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '10px', fontFamily: 'var(--font-heading)' }}>
                🔒 Bảo Mật Phân Tầng Kép
              </h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.5, fontSize: '1rem', fontFamily: 'var(--font-sketch)' }}>
                JWT Token được ký bằng thuật toán an toàn, truyền qua Cookie HttpOnly SameSite kết hợp kiểm tra quyền sở hữu IDOR tại từng endpoint xử lý tin nhắn và bạn bè.
              </p>
            </div>

            <div className="sketch-card" style={{ padding: '30px', position: 'relative' }}>
              <div className="sketch-pin"></div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '10px', fontFamily: 'var(--font-heading)' }}>
                🎵 Âm Thanh Tinh Gọn Web Audio
              </h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.5, fontSize: '1rem', fontFamily: 'var(--font-sketch)' }}>
                Không cần tải các tệp âm thanh tĩnh gây nặng băng thông và lag; hệ thống tự động tổng hợp tần số âm thanh đa cung bậc bằng bộ tạo dao động Oscillator trực tiếp từ phần cứng.
              </p>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default FeaturesPage;
