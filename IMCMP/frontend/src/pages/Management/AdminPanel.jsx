import React from 'react';
import { Users, Shield, Server, Activity, PlusCircle } from 'lucide-react';

const THEME = {
  primary: 'var(--primary)',
  success: 'var(--success)',
  purple: 'var(--accent)',
  teal: 'var(--cyan)',
  textPrimary: 'var(--text-primary)',
  textSecondary: 'var(--text-secondary)',
  border: 'var(--border-color)',
  cardBg: 'var(--bg-card)',
  bgHover: 'rgba(255, 255, 255, 0.01)',
};

function StatCard({ label, value, sub, icon: Icon, color }) {
  return (
    <div style={{ 
      background: THEME.cardBg, 
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderRadius: 16, 
      padding: '20px 24px', 
      border: `1px solid ${THEME.border}`, 
      display: 'flex', 
      flexDirection: 'column', 
      gap: 8,
      boxShadow: 'var(--glass-shadow)',
      transition: 'var(--transition-smooth)'
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = 'var(--border-color-hover)';
      e.currentTarget.style.transform = 'translateY(-2px)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = THEME.border;
      e.currentTarget.style.transform = 'none';
    }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 12, color: THEME.textSecondary, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</span>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={18} color={color} />
        </div>
      </div>
      <span style={{ fontSize: 28, fontWeight: 800, color: THEME.textPrimary, lineHeight: 1, letterSpacing: '-0.02em' }}>{value}</span>
      {sub && (
        <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500 }}>{sub}</span>
      )}
    </div>
  );
}

export default function AdminPanel({
  role,
  setUserModalOpen,
  members
}) {
  const internsCount = members.filter(m => m.role === 'intern').length;
  const mentorsCount = members.filter(m => m.role === 'mentor').length;
  const totalUsers = members.length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }} className="animate-fade-in">
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        paddingBottom: 18,
        borderBottom: `1px solid ${THEME.border}`
      }}>
        <div>
          <h1 style={{ 
            fontSize: 24, 
            fontWeight: 850, 
            background: `linear-gradient(135deg, var(--primary-light), var(--cyan))`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: 0,
            letterSpacing: '-0.02em'
          }}>
            Administration Panel
          </h1>
          <p style={{ margin: '4px 0 0', color: THEME.textSecondary, fontSize: 13 }}>
            Oversee cohorts, verify intern progress scores, and provision new credentials.
          </p>
        </div>
        {role === 'admin' && (
          <button 
            onClick={() => setUserModalOpen(true)} 
            className="btn-primary"
            style={{ padding: '9px 16px', fontSize: 13 }}
          >
            <PlusCircle size={16} /> Add New User
          </button>
        )}
      </div>

      {/* Admin stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
        <StatCard label="Total Interns" value={internsCount} sub="Cohort active" icon={Users} color="var(--primary-light)" />
        <StatCard label="Active Mentors" value={mentorsCount} sub="Guiding engineering" icon={Shield} color="var(--accent)" />
        <StatCard label="System Users" value={totalUsers} sub="Access-granted accounts" icon={Server} color="var(--cyan)" />
        <StatCard label="API Engine Health" value="99.9%" sub="All backend routers online" icon={Activity} color="var(--success)" />
      </div>

      {/* Roster list */}
      <div style={{ 
        background: THEME.cardBg, 
        backdropFilter: 'blur(20px)',
        borderRadius: 16, 
        border: `1px solid ${THEME.border}`, 
        overflow: 'hidden',
        boxShadow: 'var(--glass-shadow)'
      }}>
        <div style={{ padding: '18px 24px', borderBottom: `1px solid ${THEME.border}`, background: 'rgba(255, 255, 255, 0.01)' }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: THEME.textPrimary }}>
            Intern Roster & Milestone Progress
          </h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${THEME.border}`, background: 'rgba(255, 255, 255, 0.01)', color: THEME.textSecondary, fontWeight: 700 }}>
                <th style={{ padding: '14px 24px' }}>Name</th>
                <th style={{ padding: '14px 24px' }}>Department</th>
                <th style={{ padding: '14px 24px' }}>Completed Task Rate</th>
                <th style={{ padding: '14px 24px' }}>Roster Status</th>
              </tr>
            </thead>
            <tbody>
              {members.filter(m => m.role === 'intern').map(intern => (
                <tr 
                  key={intern.id} 
                  style={{ borderBottom: '1px solid var(--border-color)', transition: 'var(--transition-smooth)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '16px 24px', fontWeight: 700, color: THEME.textPrimary }}>{intern.name}</td>
                  <td style={{ padding: '16px 24px', color: THEME.textSecondary, fontWeight: 600 }}>{intern.department}</td>
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ width: 40, fontWeight: 800, color: THEME.textPrimary }}>{intern.progress}%</span>
                      <div style={{ flex: 1, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: 100, height: 6, maxWidth: 140 }}>
                        <div style={{ width: `${intern.progress}%`, height: 6, borderRadius: 100, background: `linear-gradient(90deg, var(--primary), var(--cyan))` }} />
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    <span style={{
                      fontSize: 10, 
                      padding: '4px 10px', 
                      borderRadius: 20,
                      background: intern.progress < 40 ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                      color: intern.progress < 40 ? 'var(--danger)' : 'var(--success)',
                      fontWeight: 800,
                      letterSpacing: '0.04em'
                    }}>
                      {intern.progress < 40 ? 'ALERT (Low Progress)' : 'ACTIVE'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
