import React, { useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, Terminal } from 'lucide-react';

const THEME = {
  primary: 'var(--primary)',
  secondary: 'var(--cyan)',
  background: 'var(--bg-card)',
  border: 'var(--border-color)',
  glowShadow: 'var(--glass-shadow)',
  textPrimary: 'var(--text-primary)',
  textSecondary: 'var(--text-secondary)',
  neutralText: 'var(--text-muted)'
};

export default function AIAssistant({
  aiChat,
  aiInput,
  setAiInput,
  aiLoading,
  handleSendAiPrompt
}) {
  const localEndRef = useRef(null);

  useEffect(() => {
    localEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiChat]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, height: 'calc(100vh - 130px)' }} className="animate-fade-in">
      {/* Header */}
      <div style={{ 
        paddingBottom: 12, 
        borderBottom: `1px solid var(--border-color)` 
      }}>
        <h1 style={{ 
          fontSize: 24, 
          fontWeight: 850, 
          background: `linear-gradient(135deg, var(--primary-light), var(--cyan))`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          margin: 0,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          letterSpacing: '-0.02em'
        }}>
          AI Virtual Assistant <Sparkles size={20} style={{ color: 'var(--cyan)' }} />
        </h1>
        <p style={{ margin: '4px 0 0', color: THEME.neutralText, fontSize: 13 }}>
          Converse with your AI mentor to receive project guidance and reference portal codebases.
        </p>
      </div>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16, minHeight: 0 }}>
        {/* Chat Console container */}
        <div style={{ 
          background: THEME.background, 
          backdropFilter: 'blur(20px)',
          border: `1px solid ${THEME.border}`, 
          borderRadius: 16, 
          display: 'flex', 
          flexDirection: 'column', 
          overflow: 'hidden',
          boxShadow: THEME.glowShadow
        }}>
          {/* Active Header bar */}
          <div style={{ 
            padding: '14px 20px', 
            borderBottom: '1px solid var(--border-color)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            background: 'rgba(255, 255, 255, 0.01)' 
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ 
                width: 34, 
                height: 34, 
                borderRadius: '50%', 
                background: `linear-gradient(135deg, var(--primary), var(--accent))`, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                boxShadow: '0 0 8px var(--primary-glow)'
              }}>
                <Bot size={16} color="white" />
              </div>
              <div>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: THEME.textPrimary }}>Portal AI Mentor</p>
                <p style={{ margin: 0, fontSize: 10, color: 'var(--success)', fontWeight: 700 }}>● Online & Intelligent</p>
              </div>
            </div>
            <span style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
              <Terminal size={12} style={{ color: 'var(--text-muted)' }} /> Local Session
            </span>
          </div>

          {/* Message Stream */}
          <div style={{ flex: 1, padding: 20, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
            {aiChat.map((msg, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                {msg.role !== 'user' && (
                  <div style={{ 
                    width: 30, 
                    height: 30, 
                    borderRadius: '50%', 
                    background: 'rgba(255,255,255,0.03)', 
                    border: '1px solid var(--border-color)',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    flexShrink: 0 
                  }}>
                    <Bot size={15} color="var(--primary-light)" />
                  </div>
                )}
                <div style={{
                  maxWidth: '72%',
                  padding: '12px 16px',
                  borderRadius: 14,
                  fontSize: 13.5,
                  lineHeight: 1.5,
                  background: msg.role === 'user' ? `linear-gradient(135deg, var(--primary), var(--accent))` : 'rgba(255, 255, 255, 0.02)',
                  color: msg.role === 'user' ? 'white' : THEME.textPrimary,
                  border: msg.role === 'user' ? 'none' : '1px solid var(--border-color)',
                  boxShadow: msg.role === 'user' ? '0 4px 10px var(--primary-glow)' : 'none'
                }}>
                  {msg.content}
                </div>
              </div>
            ))}
            {aiLoading && (
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ 
                  width: 30, 
                  height: 30, 
                  borderRadius: '50%', 
                  background: 'rgba(255,255,255,0.03)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center' 
                }}>
                  <Bot size={15} color="var(--primary-light)" />
                </div>
                <div style={{ 
                  background: 'rgba(255,255,255,0.02)', 
                  border: '1px solid var(--border-color)',
                  padding: '12px 16px', 
                  borderRadius: 14, 
                  fontSize: 13.5, 
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}>
                  Analyzing parameters...
                </div>
              </div>
            )}
            <div ref={localEndRef} />
          </div>

          {/* Form input */}
          <form onSubmit={handleSendAiPrompt} style={{ padding: 14, borderTop: '1px solid var(--border-color)', display: 'flex', gap: 10, background: 'rgba(0,0,0,0.1)' }}>
            <input
              value={aiInput}
              onChange={e => setAiInput(e.target.value)}
              placeholder="Ask about react, database setups, how to verify certificates..."
              className="modern-input"
              style={{ flex: 1 }}
              disabled={aiLoading}
            />
            <button 
              type="submit" 
              disabled={aiLoading || !aiInput.trim()} 
              className="btn-primary"
              style={{ padding: '0 20px' }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>

        {/* Quick prompts panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ 
            background: THEME.background, 
            backdropFilter: 'blur(20px)',
            border: `1px solid ${THEME.border}`, 
            borderRadius: 16, 
            padding: 18,
            boxShadow: THEME.glowShadow
          }}>
            <h4 style={{ margin: '0 0 12px', fontSize: 13, fontWeight: 800, color: THEME.textPrimary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Quick Prompts</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                "Explain React patterns in the LMS",
                "Explain Node & Express routes structure",
                "How to earn certificates?",
                "Help me complete my weekly tasks"
              ].map((txt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => { setAiInput(txt); }}
                  style={{ 
                    background: 'rgba(255, 255, 255, 0.02)', 
                    border: '1px solid var(--border-color)', 
                    borderRadius: 8, 
                    padding: 10, 
                    fontSize: 12, 
                    color: 'var(--text-secondary)', 
                    cursor: 'pointer', 
                    textAlign: 'left', 
                    fontWeight: 650,
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(99, 102, 241, 0.1)';
                    e.currentTarget.style.borderColor = 'var(--primary)';
                    e.currentTarget.style.color = 'var(--primary-light)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.color = 'var(--text-secondary)';
                  }}
                >
                  {txt}
                </button>
              ))}
            </div>
          </div>

          <div style={{ 
            background: `rgba(6, 182, 212, 0.03)`, 
            border: `1px dashed rgba(6, 182, 212, 0.25)`, 
            borderRadius: 16, 
            padding: 16, 
            fontSize: 12, 
            color: 'var(--cyan)', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: 8,
            boxShadow: THEME.glowShadow
          }}>
            <p style={{ margin: 0, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 5 }}>
              ⚡ Autonomous Portal Agent
            </p>
            <p style={{ margin: 0, lineHeight: 1.5, color: THEME.neutralText }}>
              Running locally in browser cache logic. Fast responses and zero server-side configurations required.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
