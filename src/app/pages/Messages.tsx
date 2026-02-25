import React, { useState } from 'react';
import { ChevronLeft, Send } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useDragScroll } from '../hooks/useDragScroll';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'nutritionist';
  timestamp: string;
}

const messages: Message[] = [
  {
    id: 1,
    text: "I've updated your meal plan for the second trimester.",
    sender: 'nutritionist',
    timestamp: 'Yesterday',
  },
  {
    id: 2,
    text: 'Please review when you get a chance and let me know if you have any questions.',
    sender: 'nutritionist',
    timestamp: 'Yesterday',
  },
  {
    id: 3,
    text: 'Will check it out today. Thanks!',
    sender: 'user',
    timestamp: 'Yesterday',
  },
];

export const Messages: React.FC = () => {
  const navigate = useNavigate();
  const [messageInput, setMessageInput] = useState('');
  const scrollRef = useDragScroll();

  const handleSend = () => {
    if (messageInput.trim()) {
      // Handle send message
      setMessageInput('');
    }
  };

  return (
    <>
      {/* Colorful Blur Orbs Background - Fixed Layer */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        zIndex: 0,
        pointerEvents: 'none',
      }}>
        {/* Purple orb - top right */}
        <div style={{
          position: 'absolute',
          top: '-100px',
          right: '-100px',
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(147, 51, 234, 0.3) 0%, rgba(126, 34, 206, 0.2) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
        }} />
        
        {/* Blue orb - top left */}
        <div style={{
          position: 'absolute',
          top: '-90px',
          left: '-110px',
          width: '370px',
          height: '370px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.28) 0%, rgba(37, 99, 235, 0.18) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(75px)',
        }} />
        
        {/* Pink orb - bottom left */}
        <div style={{
          position: 'absolute',
          bottom: '-120px',
          left: '-80px',
          width: '340px',
          height: '340px',
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.32) 0%, rgba(219, 39, 119, 0.22) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(85px)',
        }} />
        
        {/* Cyan orb - bottom right */}
        <div style={{
          position: 'absolute',
          bottom: '-100px',
          right: '-100px',
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.26) 0%, rgba(6, 182, 212, 0.16) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
        }} />
      </div>

      <div className="bg-[#F0F4F8] flex flex-col relative" style={{ minHeight: '100%', height: '100vh' }}>
        {/* Header */}
        <div className="bg-white px-4 py-4 border-b border-gray-100 flex items-center gap-4" style={{ paddingTop: '56px', position: 'relative', zIndex: 1 }}>
          <button
            onClick={() => navigate('/')}
            className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center"
          >
            <ChevronLeft size={20} />
          </button>
          <h1 className="text-lg flex-1 text-center mr-10" style={{ fontFamily: "'Varela Round', sans-serif" }}>
            Nutritionist Anita
          </h1>
        </div>

        {/* Messages Container */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-6 space-y-4" style={{ paddingBottom: '120px' }}>
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`
                  max-w-[80%] rounded-3xl px-5 py-3
                  ${
                    message.sender === 'user'
                      ? 'bg-[#0766F1] text-white rounded-br-lg'
                      : 'bg-white text-[#2D2D2D] rounded-bl-lg'
                  }
                `}
              >
                <p className="text-base leading-relaxed mb-1">{message.text}</p>
                <p
                  className={`text-xs ${
                    message.sender === 'user' ? 'text-blue-100' : 'text-[#848484]'
                  }`}
                >
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="bg-white border-t border-gray-100 px-6 py-4">
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Type a message..."
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-[#F8F9FA] rounded-full px-5 py-3 text-base outline-none placeholder:text-[#848484]"
            />
            <button
              onClick={handleSend}
              className="w-12 h-12 rounded-full bg-[#0766F1] flex items-center justify-center text-white active:bg-blue-700"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};