import React, { useState } from 'react';
import { Award, Download, Lock, ShieldCheck } from 'lucide-react';

const THEME = {
  primary: 'var(--warning)',
  secondary: 'var(--primary)',
  accent: 'var(--bg-sidebar)',
  textPrimary: 'var(--text-primary)',
  textSecondary: 'var(--text-secondary)',
  border: 'var(--border-color)',
  cardBg: 'var(--bg-card)',
  certBorder: '#d97706'
};

export default function Certificates({
  certificates,
  currentUser,
  overallProgress,
  handleGenerateCertificate,
  badges
}) {
  const [hoveredBadge, setHoveredBadge] = useState(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }} className="animate-fade-in">
      {/* Header */}
      <div style={{ 
        paddingBottom: 18, 
        borderBottom: '1px solid var(--border-color)'
      }}>
        <h1 style={{ 
          fontSize: 24, 
          fontWeight: 850, 
          background: `linear-gradient(135deg, var(--primary-light), var(--cyan))`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          margin: 0,
          letterSpacing: '-0.02em'
        }}>
          Certificates & Achievements
        </h1>
        <p style={{ margin: '4px 0 0', color: THEME.textSecondary, fontSize: 13 }}>
          Verify course milestones, inspect unlocked skill badges, and generate official credentials.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24, alignItems: 'start' }}>
        {/* Certificate section */}
        <div style={{ 
          background: THEME.cardBg, 
          backdropFilter: 'blur(20px)',
          borderRadius: 16, 
          padding: 28, 
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--glass-shadow)'
        }}>
          <h3 style={{ margin: '0 0 20px', fontSize: 16, fontWeight: 700, color: THEME.textPrimary, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={20} color="var(--primary-light)" /> Digital Certificate Credentials
          </h3>
          
          {certificates.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Premium Certificate frame */}
              <div style={{ 
                border: `6px double ${THEME.certBorder}`, 
                padding: '36px 28px', 
                borderRadius: 12, 
                textAlign: 'center', 
                background: 'rgba(255, 255, 255, 0.015)', 
                position: 'relative',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                borderColor: 'var(--warning)'
              }}>
                <div style={{ 
                  position: 'absolute', 
                  top: 16, 
                  right: 16, 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 4, 
                  color: 'var(--success)', 
                  fontSize: 11, 
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em'
                }}>
                  <ShieldCheck size={14} /> Verified Profile
                </div>

                <p style={{ margin: 0, fontSize: 13, fontWeight: 800, color: 'var(--warning)', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                  Certificate of Completion
                </p>
                
                <h2 style={{ fontSize: 28, fontWeight: 800, color: 'var(--text-primary)', margin: '22px 0 14px', fontFamily: 'Georgia, serif' }}>
                  {currentUser?.name}
                </h2>
                
                <p style={{ margin: 0, fontSize: 14, color: THEME.textSecondary, lineHeight: 1.6, maxWidth: 460, marginLeft: 'auto', marginRight: 'auto' }}>
                  has successfully completed all milestones of the intensive 
                  <strong style={{ color: 'var(--text-primary)' }}> Full Stack Development & Mentorship Program</strong>, 
                  demonstrating mastery over task sprints, architecture structures, and cohort collaborations.
                </p>

                <div style={{ 
                  borderTop: `1px solid var(--border-color)`, 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  marginTop: 32, 
                  paddingTop: 18, 
                  fontSize: 12, 
                  color: THEME.textSecondary 
                }}>
                  <div style={{ textAlign: 'left' }}>
                    <p style={{ margin: 0, fontWeight: 700, color: THEME.textPrimary }}>ID: {certificates[0].certId}</p>
                    <p style={{ margin: '4px 0 0', color: 'var(--text-muted)' }}>Issued: {certificates[0].issuedAt}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: 0, fontWeight: 700, color: THEME.textPrimary }}>{certificates[0].issuer}</p>
                    <p style={{ margin: '4px 0 0', color: 'var(--success)', fontWeight: 700 }}>Verified Asset Record</p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => window.print()} 
                className="btn-primary"
                style={{ 
                  alignSelf: 'center',
                  background: 'linear-gradient(135deg, var(--warning), #b45309)',
                  boxShadow: '0 4px 15px rgba(217, 119, 6, 0.4)'
                }}
              >
                <Download size={14} /> Download PDF Transcript
              </button>
            </div>
          ) : (
            <div style={{ 
              background: 'rgba(255, 255, 255, 0.02)', 
              border: '1.5px dashed var(--border-color)', 
              padding: '36px 20px', 
              borderRadius: 16, 
              textAlign: 'center', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 12, 
              alignItems: 'center' 
            }}>
              <Award size={40} style={{ color: 'var(--text-muted)' }} />
              <span style={{ fontSize: 15, fontWeight: 800, color: THEME.textPrimary }}>Completion Certificate Locked</span>
              <p style={{ margin: 0, fontSize: 13, color: THEME.textSecondary, maxWidth: 320, lineHeight: 1.5 }}>
                Achieve 100% aggregate progress by completing courseware modules and active task sprints to issue your digital credential.
              </p>
              
              <div style={{ marginTop: 12, width: '100%', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-color)', borderRadius: 10, height: 8, maxWidth: 280 }}>
                <div style={{ background: 'var(--cyan)', height: 8, borderRadius: 10, width: `${overallProgress}%`, transition: 'width 0.4s ease' }} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--cyan)' }}>Current progress: {overallProgress}%</span>
              
              {overallProgress >= 100 && (
                <button 
                  onClick={handleGenerateCertificate} 
                  className="btn-primary"
                  style={{ 
                    marginTop: 14,
                    background: 'var(--success)',
                    boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
                  }}
                >
                  Generate Digital Certificate
                </button>
              )}
            </div>
          )}
        </div>

        {/* Gamified Achievements Column */}
        <div style={{ 
          background: THEME.cardBg, 
          backdropFilter: 'blur(20px)',
          borderRadius: 16, 
          padding: 24, 
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--glass-shadow)'
        }}>
          <h3 style={{ margin: '0 0 20px', fontSize: 16, fontWeight: 800, color: THEME.textPrimary }}>
            Milestone Achievement Badges
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {badges.map(b => {
              const isHovered = hoveredBadge === b.id;
              return (
                <div 
                  key={b.id} 
                  style={{ 
                    display: 'flex', 
                    gap: 14, 
                    padding: 16, 
                    background: b.earned ? b.color + '0e' : 'rgba(255,255,255,0.01)', 
                    borderRadius: 12, 
                    border: b.earned ? `1px solid ${b.color}45` : '1px solid var(--border-color)', 
                    alignItems: 'center', 
                    opacity: b.earned ? 1 : 0.45,
                    transform: isHovered && b.earned ? 'scale(1.02)' : 'scale(1)',
                    boxShadow: isHovered && b.earned ? `0 4px 15px ${b.color}15` : 'none',
                    transition: 'var(--transition-smooth)',
                    cursor: b.earned ? 'pointer' : 'default'
                  }}
                  onMouseEnter={() => setHoveredBadge(b.id)}
                  onMouseLeave={() => setHoveredBadge(null)}
                >
                  <div style={{ 
                    fontSize: 28, 
                    width: 46, 
                    height: 46, 
                    borderRadius: '50%', 
                    background: b.earned ? b.color + '18' : 'rgba(255,255,255,0.03)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: b.earned ? `0 0 10px ${b.color}12` : 'none'
                  }}>
                    {b.earned ? b.emoji : <Lock size={16} style={{ color: 'var(--text-muted)' }} />}
                  </div>
                  <div>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 800, color: b.earned ? THEME.textPrimary : 'var(--text-muted)' }}>
                      {b.name}
                    </p>
                    <p style={{ margin: '3px 0 0', fontSize: 11, color: b.earned ? 'var(--success)' : 'var(--text-muted)', fontWeight: 700 }}>
                      {b.earned ? 'Status: Unlocked' : 'Status: Locked'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
