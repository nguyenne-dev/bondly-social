import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { 
  Compass, 
  Search, 
  Users, 
  MessageSquare, 
  Code, 
  Palette, 
  Gamepad2, 
  Coffee, 
  BookOpen, 
  GitBranch, 
  Zap, 
  Sparkles,
  UserPlus
} from 'lucide-react';

export const ExplorePage = () => {
  const { isAuthenticated } = useAuth();
  const { onlineUsers } = useSocket();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Tất Cả Kênh' },
    { id: 'tech', name: 'Công Nghệ & Code' },
    { id: 'design', name: 'UI/UX Design' },
    { id: 'gaming', name: 'Gaming' },
    { id: 'chill', name: 'Trò Chuyện Tự Do' },
  ];

  const channels = [
    {
      id: 'tech-hub',
      title: '#tech-hub • Lập Trình Viên',
      category: 'tech',
      desc: 'Bàn luận kiến trúc Fullstack, React 18, Node.js, WebSockets và AI Engineering cùng các lập trình viên.',
      members: 3420,
      activeNow: 148,
      tags: ['JavaScript', 'React', 'Node.js', 'WebSockets', 'AI'],
      icon: <Code size={22} color="var(--primary)" strokeWidth={2.5} />,
    },
    {
      id: 'design-uiux',
      title: '#design-uiux • Sáng Tạo & Giao Diện',
      category: 'design',
      desc: 'Không gian chia sẻ thiết kế giao diện Figma, Sketchbook, Hand-drawn UI và hệ thống Design System.',
      members: 1850,
      activeNow: 64,
      tags: ['Figma', 'UI/UX', 'Sketch', 'DesignSystem'],
      icon: <Palette size={22} color="var(--primary)" strokeWidth={2.5} />,
    },
    {
      id: 'gaming-lounge',
      title: '#gaming-lounge • Đấu Trường Game',
      category: 'gaming',
      desc: 'Tìm đồng đội leo rank, chia sẻ mẹo chơi game và thảo luận về các tựa game Esports hot nhất.',
      members: 2190,
      activeNow: 95,
      tags: ['Esports', 'PC Gaming', 'Co-op', 'Streaming'],
      icon: <Gamepad2 size={22} color="var(--sketch-blue)" strokeWidth={2.5} />,
    },
    {
      id: 'casual-hangout',
      title: '#casual-hangout • Quán Cà Phê Online',
      category: 'chill',
      desc: 'Kênh trò chuyện tự do, chia sẻ playlist âm nhạc, góc làm việc và các chủ đề đời sống hàng ngày.',
      members: 4600,
      activeNow: 210,
      tags: ['Music', 'Chill', 'Daily Life', 'Networking'],
      icon: <Coffee size={22} color="#f59e0b" strokeWidth={2.5} />,
    },
    {
      id: 'study-hub',
      title: '#study-hub • Ôn Luyện & Phỏng Vấn',
      category: 'tech',
      desc: 'Cùng nhau giải thuật toán LeetCode, chuẩn bị CV phỏng vấn Backend/Frontend và học tập mỗi ngày.',
      members: 1240,
      activeNow: 52,
      tags: ['LeetCode', 'Interview', 'Computer Science'],
      icon: <BookOpen size={22} color="var(--online)" strokeWidth={2.5} />,
    },
    {
      id: 'open-source',
      title: '#open-source • Mã Nguồn Mở',
      category: 'tech',
      desc: 'Đóng góp dự án mã nguồn mở, chia sẻ repositories thú vị và cùng xây dựng các công cụ hữu ích cho cộng đồng.',
      members: 950,
      activeNow: 38,
      tags: ['GitHub', 'OpenSource', 'Libraries'],
      icon: <GitBranch size={22} color="var(--sketch-blue)" strokeWidth={2.5} />,
    },
  ];

  const filteredChannels = channels.filter((ch) => {
    const matchesCategory = activeCategory === 'all' || ch.category === activeCategory;
    const matchesSearch =
      ch.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ch.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ch.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleJoinChannel = (channel) => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      navigate('/chat');
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* Header Banner */}
      <section
        style={{
          padding: '60px 24px 40px',
          textAlign: 'center',
          borderBottom: '2.5px dashed var(--border-color)',
          backgroundColor: 'var(--bg-subtle)',
        }}
      >
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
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
              transform: 'rotate(-1deg)',
            }}
          >
            <Compass size={18} strokeWidth={2.5} />
            <span>Khám Phá Kênh Cộng Đồng Vẽ Tay</span>
          </div>

          <h1 style={{ fontSize: '2.6rem', fontWeight: 900, marginBottom: '12px', fontFamily: 'var(--font-heading)' }}>
            Kết Nối Với Những <span className="sketch-highlight">Kênh Chat Hàng Đầu</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', lineHeight: 1.6, marginBottom: '28px', fontFamily: 'var(--font-sketch)' }}>
            Tham gia các phòng chat theo chủ đề công nghệ, thiết kế, gaming hoặc kết nối trực tiếp với các lập trình viên đang trực tuyến.
          </p>

          {/* Search Box */}
          <div
            style={{
              position: 'relative',
              maxWidth: '560px',
              margin: '0 auto',
            }}
          >
            <Search
              size={20}
              strokeWidth={2.5}
              style={{
                position: 'absolute',
                left: '16px',
                top: '15px',
                color: 'var(--text-subtle)',
              }}
            />
            <input
              type="text"
              className="form-input"
              style={{
                paddingLeft: '48px',
                height: '50px',
                fontSize: '1.05rem',
              }}
              placeholder="Tìm kiếm kênh chat, thẻ tags (#react, #gaming, #uiux)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 24px', flex: 1, width: '100%' }}>
        {/* Category Filters */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '40px',
            justifyContent: 'center',
          }}
        >
          {categories.map((cat, idx) => {
            const isActive = activeCategory === cat.id;
            const rotation = idx % 2 === 0 ? '-1deg' : '1.2deg';
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={isActive ? 'btn btn-primary' : 'btn btn-secondary'}
                style={{
                  padding: '8px 22px',
                  borderRadius: 'var(--radius-wobbly-pill)',
                  fontSize: '1rem',
                  fontWeight: 800,
                  transform: isActive ? `rotate(${rotation}) scale(1.03)` : 'none',
                }}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Channels Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '28px',
          }}
        >
          {filteredChannels.map((ch, idx) => {
            const cardRotation = idx % 2 === 0 ? '-0.8deg' : '0.8deg';
            return (
              <div
                key={ch.id}
                className="sketch-card"
                style={{
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transform: `rotate(${cardRotation})`,
                  position: 'relative',
                }}
              >
                <div className="sketch-tape"></div>

                <div>
                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: 'var(--radius-wobbly-sm)',
                        backgroundColor: 'var(--bg-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px solid var(--border-color)',
                        boxShadow: '2px 2px 0 var(--shadow-color)',
                      }}
                    >
                      {ch.icon}
                    </div>

                    <span
                      style={{
                        fontSize: '0.85rem',
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-wobbly-pill)',
                        backgroundColor: 'var(--sketch-green-light)',
                        border: '1.5px solid var(--border-color)',
                        color: 'var(--text-main)',
                        fontWeight: 800,
                        fontFamily: 'var(--font-sketch)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <span className="online-dot" style={{ width: '8px', height: '8px' }} />
                      {ch.activeNow} đang chat
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
                    {ch.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.5, marginBottom: '18px', fontFamily: 'var(--font-sketch)' }}>
                    {ch.desc}
                  </p>

                  {/* Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                    {ch.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          padding: '3px 10px',
                          borderRadius: 'var(--radius-wobbly-pill)',
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--text-main)',
                          border: '1.5px solid var(--border-color)',
                          fontFamily: 'var(--font-sketch)',
                        }}
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer action */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '16px',
                    borderTop: '2px dashed var(--border-color)',
                  }}
                >
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-sketch)', fontWeight: 700 }}>
                    <Users size={16} strokeWidth={2.2} /> {ch.members.toLocaleString()} thành viên
                  </span>

                  <button
                    onClick={() => handleJoinChannel(ch)}
                    className="btn btn-primary"
                    style={{ height: '38px', padding: '0 18px', fontSize: '0.95rem' }}
                  >
                    <MessageSquare size={16} strokeWidth={2.5} />
                    <span>Tham Gia</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ExplorePage;
