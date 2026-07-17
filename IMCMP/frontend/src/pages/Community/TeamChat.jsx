import React, { useRef, useEffect } from 'react';
import { MessageSquare, Send, Hash, Users } from 'lucide-react';

const THEME = {
  primary: 'var(--primary)',
  secondary: 'var(--cyan)',
  textPrimary: 'var(--text-primary)',
  textSecondary: 'var(--text-secondary)',
  border: 'var(--border-color)',
  cardBg: 'var(--bg-card)',
  bgHover: 'rgba(99, 102, 241, 0.15)',
  chatBubbleSelf: 'linear-gradient(135deg, var(--primary), var(--accent))',
  chatBubbleOther: 'rgba(255, 255, 255, 0.03)'
};

export default function TeamChat({
  currentUser,
  activeChannel,
  setActiveChannel,
  chatChannels,
  chatInput,
  setChatInput,
  handleSendChatMessage,
  members
}) {
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatChannels, activeChannel]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, height: 'calc(100vh - 130px)' }} className="animate-fade-in">
      {/* Header */}
      <div style={{ 
        paddingBottom: 12, 
        borderBottom: `1px solid var(--border-color)` 
      }}>
        <h1 style={{ fontSize: 24, fontWeight: 850, color: 'var(--primary-light)', margin: 0, display: 'flex', alignItems: 'center', gap: 8, letterSpacing: '-0.02em' }}>
          <MessageSquare size={24} /> Cohort Communication
        </h1>
        <p style={{ margin: '4px 0 0', color: THEME.textSecondary, fontSize: 13 }}>
          Connect with team cohorts, share code deliverables, and align with engineering mentors.
        </p>
      </div>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '200px 1fr 240px', gap: 16, minHeight: 0 }}>
        {/* Left Column: Channels */}
        <div style={{ 
          background: THEME.cardBg, 
          backdropFilter: 'blur(20px)',
          border: `1px solid ${THEME.border}`, 
          borderRadius: 16, 
          padding: 16, 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 14,
          boxShadow: 'var(--glass-shadow)'
        }}>
          <h3 style={{ margin: 0, fontSize: 12, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Hash size={12} /> Discussion Channels
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {['team', 'general', 'help'].map(ch => {
              const isActive = activeChannel === ch;
              return (
                <button
                  key={ch}
                  onClick={() => setActiveChannel(ch)}
                  style={{
                    width: '100%', 
                    padding: '10px 12px', 
                    border: 'none', 
                    borderRadius: 8, 
                    cursor: 'pointer', 
                    textAlign: 'left', 
                    fontSize: 13, 
                    fontWeight: isActive ? 700 : 500,
                    background: isActive ? THEME.bgHover : 'transparent', 
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    transition: 'var(--transition-smooth)',
                    borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent'
                  }}
                  onMouseEnter={e => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                      e.currentTarget.style.color = 'var(--text-primary)';
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'var(--text-secondary)';
                    }
                  }}
                >
                  <span style={{ fontSize: 14, color: isActive ? 'var(--primary-light)' : 'var(--text-muted)' }}>#</span>
                  {ch}
                </button>
              );
            })}
          </div>
        </div>

        {/* Middle Column: Chat Window */}
        <div style={{ 
          background: THEME.cardBg, 
          backdropFilter: 'blur(20px)',
          border: `1px solid ${THEME.border}`, 
          borderRadius: 16, 
          display: 'flex', 
          flexDirection: 'column', 
          overflow: 'hidden',
          boxShadow: 'var(--glass-shadow)'
        }}>
          {/* Channel Name bar */}
          <div style={{ 
            padding: '14px 20px', 
            borderBottom: `1px solid ${THEME.border}`, 
            background: 'rgba(255, 255, 255, 0.01)', 
            fontSize: 14, 
            fontWeight: 800, 
            color: THEME.textPrimary,
            display: 'flex',
            alignItems: 'center',
            gap: 6
          }}>
            <span style={{ color: 'var(--primary-light)', fontSize: 16 }}>#</span> {activeChannel} Channel
          </div>

          {/* Messages list */}
          <div style={{ flex: 1, padding: 20, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {(chatChannels[activeChannel] || []).map(msg => {
              const isSelf = msg.author?.name === currentUser?.name;
              return (
                <div key={msg.id} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', flexDirection: isSelf ? 'row-reverse' : 'row' }}>
                  {/* Avatar */}
                  <div style={{ 
                    width: 32, 
                    height: 32, 
                    borderRadius: '50%', 
                    background: isSelf ? `linear-gradient(135deg, var(--primary), var(--accent))` : 'rgba(255,255,255,0.05)', 
                    border: '1px solid var(--border-color)',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    fontSize: 12, 
                    fontWeight: 700, 
                    color: 'white', 
                    flexShrink: 0 
                  }}>
                    {msg.author?.avatarInitials}
                  </div>
                  
                  {/* Bubble wrapper */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: isSelf ? 'flex-end' : 'flex-start', maxWidth: '70%' }}>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'baseline', marginBottom: 4 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: THEME.textPrimary }}>{msg.author?.name}</span>
                      <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <div style={{
                      padding: '10px 14px',
                      borderRadius: 12,
                      fontSize: 13.5,
                      lineHeight: 1.45,
                      background: isSelf ? THEME.chatBubbleSelf : THEME.chatBubbleOther,
                      color: isSelf ? 'white' : THEME.textPrimary,
                      border: `1px solid ${isSelf ? 'transparent' : 'var(--border-color)'}`,
                      boxShadow: isSelf ? '0 4px 10px var(--primary-glow)' : 'none'
                    }}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={scrollRef} />
          </div>

          {/* Form input */}
          <form onSubmit={handleSendChatMessage} style={{ padding: 12, borderTop: `1px solid ${THEME.border}`, display: 'flex', gap: 8, background: 'rgba(0,0,0,0.1)' }}>
            <input
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              placeholder={`Message #${activeChannel}`}
              className="modern-input"
              style={{ flex: 1 }}
            />
            <button 
              type="submit" 
              className="btn-primary"
              style={{ padding: '0 18px' }}
            >
              <Send size={15} />
            </button>
          </form>
        </div>

        {/* Right Column: Members */}
        <div style={{ 
          background: THEME.cardBg, 
          backdropFilter: 'blur(20px)',
          border: `1px solid ${THEME.border}`, 
          borderRadius: 16, 
          padding: 16, 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 14, 
          overflowY: 'auto',
          boxShadow: 'var(--glass-shadow)'
        }}>
          <h3 style={{ margin: 0, fontSize: 12, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Users size={12} /> Active Cohort ({members.length})
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {members.map(m => (
              <div 
                key={m.id} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 10,
                  padding: '6px 8px',
                  borderRadius: 8,
                  transition: 'var(--transition-smooth)'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ position: 'relative' }}>
                  <div style={{ 
                    width: 32, 
                    height: 32, 
                    borderRadius: '50%', 
                    background: `linear-gradient(135deg, var(--primary), var(--accent))`, 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    fontSize: 11, 
                    fontWeight: 700, 
                    color: 'white',
                    boxShadow: '0 0 5px rgba(139, 92, 246, 0.2)'
                  }}>
                    {m.avatarInitials}
                  </div>
                  {/* Status Indicator */}
                  <div style={{ 
                    width: 9, 
                    height: 9, 
                    borderRadius: '50%', 
                    background: m.status === 'online' ? 'var(--success)' : m.status === 'away' ? 'var(--warning)' : 'var(--text-muted)', 
                    position: 'absolute', 
                    bottom: -1, 
                    right: -1, 
                    border: '2px solid var(--bg-card)',
                    boxShadow: m.status === 'online' ? '0 0 6px var(--success)' : 'none'
                  }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontSize: 12.5, fontWeight: 700, color: THEME.textPrimary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {m.name}
                  </p>
                  <p style={{ margin: 0, fontSize: 10, color: 'var(--text-muted)', textTransform: 'capitalize', fontWeight: 600 }}>
                    {m.role} · {m.department || 'Staff'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
