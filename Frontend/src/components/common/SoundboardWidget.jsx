import React, { useState } from 'react';
import { Volume2, Play, Zap, CheckCircle2, RotateCcw, Heart } from 'lucide-react';

export const SoundboardWidget = () => {
  const [activeSound, setActiveSound] = useState(null);

  const playSynthesizedSound = (type) => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      setActiveSound(type);

      if (type === 'message') {
        // 880Hz -> 1760Hz double chime
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1760, audioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15);
      } else if (type === 'reaction') {
        // 600Hz -> 1400Hz chirp
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(600, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1400, audioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.18);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.18);
      } else if (type === 'success') {
        // C5-E5-G5 harmonic chord
        [523.25, 659.25, 783.99].forEach((freq, idx) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.06);
          gain.gain.setValueAtTime(0.2, audioCtx.currentTime + idx * 0.06);
          gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.35);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(audioCtx.currentTime + idx * 0.06);
          osc.stop(audioCtx.currentTime + 0.35);
        });
      } else if (type === 'recall') {
        // 450Hz -> 120Hz sweep
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(450, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.2);
      }

      setTimeout(() => {
        setActiveSound(null);
      }, 350);
    } catch (e) {
      console.warn('AudioContext requires user gesture');
    }
  };

  const sounds = [
    { id: 'message', name: 'Tin Nhắn Đến (Chime)', icon: <Zap size={16} color="var(--primary)" />, desc: 'Tần số 880Hz ➔ 1760Hz' },
    { id: 'reaction', name: 'Thả Cảm Xúc (Chirp)', icon: <Heart size={16} color="var(--primary)" />, desc: 'Tần số 600Hz ➔ 1400Hz' },
    { id: 'success', name: 'Kết Nối Thành Công', icon: <CheckCircle2 size={16} color="var(--online)" />, desc: 'Hợp âm Đô Trưởng' },
    { id: 'recall', name: 'Thu Hồi Tin Nhắn', icon: <RotateCcw size={16} color="var(--warning)" />, desc: 'Hạ tần số 450Hz ➔ 120Hz' },
  ];

  return (
    <div
      className="sketch-card"
      style={{
        padding: '24px',
        borderRadius: 'var(--radius-wobbly-md)',
        border: '2.5px solid var(--border-color)',
        boxShadow: 'var(--shadow-md)',
        marginTop: '32px',
        backgroundColor: 'var(--bg-surface)',
        position: 'relative',
      }}
    >
      <div className="sketch-tape"></div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: 'var(--radius-wobbly-sm)',
              backgroundColor: 'var(--sketch-yellow)',
              color: 'var(--sketch-yellow-text)',
              border: '2px solid var(--border-color)',
              boxShadow: '2px 2px 0 var(--shadow-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Volume2 size={20} strokeWidth={2.5} />
          </div>
          <div>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', fontFamily: 'var(--font-heading)' }}>
              Web Audio Sound FX Synthesizer
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)' }}>
              Âm thanh tổng hợp trực tiếp bằng dao động sóng tần số qua trình duyệt (0ms lag, không tải file mp3)
            </p>
          </div>
        </div>

        <span
          style={{
            fontFamily: 'var(--font-sketch)',
            fontSize: '0.85rem',
            fontWeight: 700,
            padding: '4px 10px',
            borderRadius: 'var(--radius-wobbly-pill)',
            backgroundColor: 'var(--bg-subtle)',
            border: '1.5px solid var(--border-color)',
            boxShadow: '1px 1px 0 var(--border-color)',
          }}
        >
          🎵 Live Synthesis
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '14px',
        }}
      >
        {sounds.map((s) => {
          const isActive = activeSound === s.id;
          return (
            <button
              key={s.id}
              onClick={() => playSynthesizedSound(s.id)}
              className="btn btn-secondary"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                padding: '14px 16px',
                borderRadius: 'var(--radius-wobbly-sm)',
                border: '2px solid var(--border-color)',
                boxShadow: isActive ? 'var(--shadow-pressed)' : 'var(--shadow-sm)',
                backgroundColor: isActive ? 'var(--sketch-yellow)' : 'var(--bg-surface)',
                transform: isActive ? 'translate(2px, 2px)' : 'none',
                textAlign: 'left',
                gap: '4px',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {s.icon}
                  <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-main)', fontFamily: 'var(--font-sketch)' }}>
                    {s.name}
                  </span>
                </div>
                <Play size={14} fill={isActive ? 'var(--primary)' : 'none'} strokeWidth={2.5} />
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sketch)' }}>
                {s.desc}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SoundboardWidget;
