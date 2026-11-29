import React, { useState, useRef } from 'react';
import { Send, Image as ImageIcon, Smile, X } from 'lucide-react';
import { uploadApi } from '../../api/upload.api';
import { EMOJI_LIST } from '../../utils/constants';

export const ChatInput = ({
  onSendMessage,
  partnerId,
  conversationId,
  sendTypingSocket,
  sendStopTypingSocket,
}) => {
  const [inputText, setInputText] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const typingTimeoutRef = useRef(null);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  // Typing event handler
  const handleInputChange = (e) => {
    setInputText(e.target.value);

    if (conversationId && partnerId && sendTypingSocket) {
      sendTypingSocket(partnerId, conversationId);

      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => {
        if (sendStopTypingSocket) {
          sendStopTypingSocket(partnerId, conversationId);
        }
      }, 2000);
    }
  };

  // Send message submit
  const handleSend = (e) => {
    e?.preventDefault();
    if (!inputText.trim() && !selectedImage) return;

    if (onSendMessage) {
      onSendMessage({
        receiverId: partnerId,
        text: inputText.trim(),
        media: selectedImage
          ? {
              url: selectedImage,
              type: 'image',
              name: 'photo.png',
            }
          : null,
      });
    }

    setInputText('');
    setSelectedImage(null);
    setShowEmojiPicker(false);
    if (textareaRef.current) textareaRef.current.style.height = '44px';

    if (conversationId && partnerId && sendStopTypingSocket) {
      sendStopTypingSocket(partnerId, conversationId);
    }
  };

  // Image upload handler directly to Cloudinary
  const handleImageSelect = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) {
      try {
        setUploadingImage(true);
        const res = await uploadApi.uploadImage(file);
        if (res?.data?.url) {
          setSelectedImage(res.data.url);
        }
      } catch (err) {
        console.error('Lỗi khi tải ảnh lên Cloudinary:', err);
      } finally {
        setUploadingImage(false);
      }
    }
  };

  const handleEmojiClick = (emoji) => {
    setInputText((prev) => prev + emoji);
  };

  return (
    <div className="chat-input-bar">
      {/* Selected Image Preview: Pinned Photo */}
      {selectedImage && (
        <div
          style={{
            position: 'relative',
            display: 'inline-block',
            marginBottom: '12px',
            borderRadius: 'var(--radius-wobbly-sm)',
            overflow: 'hidden',
            border: '2px solid var(--border-color)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <img
            src={selectedImage}
            alt="Preview"
            style={{ width: '84px', height: '84px', objectFit: 'cover', display: 'block' }}
          />
          <button
            onClick={() => setSelectedImage(null)}
            style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              background: 'var(--primary)',
              color: '#fff',
              border: '1.5px solid var(--border-color)',
              borderRadius: '50%',
              width: '22px',
              height: '22px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label="Xóa ảnh đính kèm"
          >
            <X size={12} strokeWidth={2.5} />
          </button>
        </div>
      )}

      {/* Quick Emoji Picker Floating Panel: Sticker Pad */}
      {showEmojiPicker && (
        <div className="chat-emoji-picker-panel animate-fade-in">
          <div className="sketch-tape"></div>
          {EMOJI_LIST.map((emoji) => (
            <button
              key={emoji}
              onClick={() => handleEmojiClick(emoji)}
              className="chat-emoji-btn"
              type="button"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}

      {/* Input Form */}
      <form
        onSubmit={handleSend}
        style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
      >
        {/* Hidden File Input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleImageSelect}
          accept="image/*"
          style={{ display: 'none' }}
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="btn-icon"
          title="Đính kèm hình ảnh"
          aria-label="Đính kèm hình ảnh"
          disabled={uploadingImage}
        >
          <ImageIcon size={18} strokeWidth={2.2} />
        </button>

        <button
          type="button"
          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          className="btn-icon"
          title="Thả Emoji"
          aria-label="Mở bảng chọn emoji"
        >
          <Smile size={18} strokeWidth={2.2} />
        </button>

        <textarea
          ref={textareaRef}
          rows={1}
          className="form-input"
          placeholder="Nhập tin nhắn... (Shift + Enter để xuống dòng)"
          value={inputText}
          onChange={(e) => {
            handleInputChange(e);
            e.target.style.height = 'auto';
            e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          style={{
            minHeight: '44px',
            maxHeight: '120px',
            padding: '10px 14px',
            borderRadius: 'var(--radius-wobbly-sm)',
            resize: 'none',
            overflowY: 'auto',
            lineHeight: 1.45,
            fontSize: '1rem',
            fontFamily: 'var(--font-sketch)',
          }}
        />

        <button
          type="submit"
          className="btn btn-primary"
          style={{ height: '42px', padding: '0 18px', fontSize: '0.94rem' }}
          disabled={(!inputText.trim() && !selectedImage) || uploadingImage}
          aria-label="Gửi tin nhắn"
        >
          <Send size={18} strokeWidth={2.5} />
          <span>Gửi</span>
        </button>
      </form>
    </div>
  );
};

export default ChatInput;
