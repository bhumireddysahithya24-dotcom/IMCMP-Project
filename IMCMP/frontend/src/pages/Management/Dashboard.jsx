import React from 'react';
import { 
  CircleCheck, Clock, Target, Zap, PlusCircle, ArrowRight,
  Activity, Bell, Calendar, TrendingUp
} from 'lucide-react';
import { 
  AreaChart, Area, RadarChart, Radar, PolarGrid, 
  PolarAngleAxis, CartesianGrid, XAxis, YAxis, Tooltip, 
  ResponsiveContainer 
} from 'recharts';

// Sleek Slate Theme Palette mapping to CSS variables
const THEME = {
  primary: 'var(--primary)', 
  primaryLight: 'var(--primary-glow)',
  success: 'var(--success)',
  accent: 'var(--accent)', 
  textPrimary: 'var(--text-primary)',
  textSecondary: 'var(--text-secondary)',
  border: 'var(--border-color)',
  cardBg: 'var(--bg-card)',
  bgHover: 'rgba(255, 255, 255, 0.02)',
};

function StatCard({ label, value, sub, icon: Icon, color, trend }) {
  return (
    <div style={{ 
      background: THEME.cardBg, 
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderRadius: 16, 
      padding: '22px 24px', 
      border: `1px solid ${THEME.border}`, 
      display: 'flex', 
      flexDirection: 'column', 
      gap: 12,
      transition: 'var(--transition-smooth)',
      boxShadow: 'var(--glass-shadow)',
      position: 'relative',
      overflow: 'hidden'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.borderColor = 'var(--border-color-hover)';
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = `0 8px 32px 0 ${color}20`;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.borderColor = THEME.border;
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'var(--glass-shadow)';
    }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 12, color: THEME.textSecondary, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{label}</span>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 10px ${color}10` }}>
          <Icon size={18} color={color} />
        </div>
      </div>
      <span style={{ fontSize: 32, fontWeight: 800, color: THEME.textPrimary, lineHeight: 1, letterSpacing: '-0.02em' }}>{value}</span>
      {sub && (
        <span style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 4, color: trend === 'up' ? 'var(--success)' : trend === 'down' ? 'var(--danger)' : 'var(--text-muted)' }}>
          {trend === 'up' && '↑ '}{trend === 'down' && '↓ '}{sub}
        </span>
      )}
    </div>
  );
}

export default function Dashboard({
  currentUser,
  role,
  completedTasksCount,
  inProgressTasksCount,
  totalHoursLogged,
  overallProgress,
  averageSkillScore,
  weeklyProgress,
  radarData,
  tasks,
  announcements,
  setLogModalOpen,
  setActiveView,
  priorityColors
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }} className="animate-fade-in">
      {/* Header and Log button */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        paddingBottom: 22, 
        borderBottom: `1px solid ${THEME.border}` 
      }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: THEME.textPrimary, margin: 0, letterSpacing: '-0.03em', background: 'linear-gradient(135deg, #ffffff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Good morning, {currentUser?.name} 👋
          </h1>
          <p style={{ fontSize: 13, color: THEME.textSecondary, margin: '6px 0 0' }}>
            Workspace: <span style={{ textTransform: 'capitalize', fontWeight: 700, color: 'var(--primary-light)' }}>{role}</span> · Department: <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{currentUser?.department}</span>
          </p>
        </div>
        {role === 'intern' && (
          <button 
            onClick={() => setLogModalOpen(true)} 
            className="btn-primary"
            style={{ padding: '10px 18px', fontSize: 13 }}
          >
            <PlusCircle size={16} /> Log Daily Update
          </button>
        )}
      </div>

      {/* Grid of stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
        <StatCard label="Tasks Completed" value={completedTasksCount} sub={`${inProgressTasksCount} currently active`} icon={CircleCheck} color="var(--success)" trend="up" />
        <StatCard label="Total Logged Hours" value={`${totalHoursLogged} hrs`} sub="Aggregate work hours" icon={Clock} color="var(--primary-light)" />
        <StatCard label="Overall Progress" value={`${overallProgress}%`} sub="Task Board & LMS Hub" icon={Target} color="var(--cyan)" />
        <StatCard label="Skill rating score" value={`${averageSkillScore}%`} sub="Mentor verified level" icon={Zap} color="var(--accent)" />
      </div>

      {/* Charts section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20, alignItems: 'stretch' }}>
        {/* Weekly Productivity Area Chart */}
        <div style={{ 
          background: THEME.cardBg, 
          backdropFilter: 'blur(20px)',
          borderRadius: 16, 
          padding: 24, 
          border: `1px solid ${THEME.border}`,
          boxShadow: 'var(--glass-shadow)'
        }}>
          <h3 style={{ margin: '0 0 20px', fontSize: 16, fontWeight: 700, color: THEME.textPrimary, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Activity size={18} color="var(--primary-light)" /> Weekly Productivity Trend
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={weeklyProgress}>
              <defs>
                <linearGradient id="dashboardTaskGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', borderRadius: 12, border: `1px solid ${THEME.border}`, color: 'var(--text-primary)', fontSize: 13, boxShadow: 'var(--glass-shadow)' }} />
              <Area type="monotone" dataKey="tasks" stroke="var(--primary)" strokeWidth={2.5} fill="url(#dashboardTaskGrad)" name="Tasks Completed" />
              <Area type="monotone" dataKey="hours" stroke="var(--cyan)" strokeWidth={2} fill="none" strokeDasharray="4 4" name="Hours Logged" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Skill Radar Chart */}
        <div style={{ 
          background: THEME.cardBg, 
          backdropFilter: 'blur(20px)',
          borderRadius: 16, 
          padding: 24, 
          border: `1px solid ${THEME.border}`,
          boxShadow: 'var(--glass-shadow)'
        }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 700, color: THEME.textPrimary, display: 'flex', alignItems: 'center', gap: 8 }}>
            <TrendingUp size={18} color="var(--accent)" /> Skill Evaluation Matrix
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.03)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: 'var(--text-secondary)', fontWeight: 600 }} />
              <Radar dataKey="A" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.2} strokeWidth={2.5} name="Skill Score" />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tasks and Announcements */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20 }}>
        {/* Active tasks list */}
        <div style={{ 
          background: THEME.cardBg, 
          backdropFilter: 'blur(20px)',
          borderRadius: 16, 
          padding: 24, 
          border: `1px solid ${THEME.border}`,
          boxShadow: 'var(--glass-shadow)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: THEME.textPrimary, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Calendar size={18} color="var(--primary-light)" /> Active Development Sprint
            </h3>
            <button 
              onClick={() => setActiveView('tasks')} 
              style={{ 
                background: 'none', 
                border: 'none', 
                fontSize: 13, 
                color: 'var(--primary-light)', 
                cursor: 'pointer', 
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                transition: 'var(--transition-smooth)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--primary-light)'}
            >
              Task Board <ArrowRight size={14} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {tasks.filter(t => t.status !== 'done').slice(0, 4).map(task => (
              <div 
                key={task.id} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 14, 
                  padding: '12px 16px', 
                  background: 'rgba(255,255,255,0.02)', 
                  borderRadius: 12, 
                  border: `1px solid ${THEME.border}`,
                  transition: 'var(--transition-smooth)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-color-hover)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = THEME.border;
                  e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                }}
              >
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: task.status === 'inprogress' ? 'var(--primary-light)' : 'var(--text-muted)', flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: THEME.textPrimary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {task.title}
                  </p>
                  <p style={{ margin: '4px 0 0', fontSize: 11, color: THEME.textSecondary }}>
                    Due: {task.dueDate || 'No deadline'} · Assignee: <span style={{ fontWeight: 600 }}>{task.assignee?.name}</span>
                  </p>
                </div>
                <span style={{ 
                  fontSize: 11, 
                  padding: '4px 10px', 
                  borderRadius: 20, 
                  background: priorityColors[task.priority] + '20', 
                  color: priorityColors[task.priority], 
                  fontWeight: 700, 
                  textTransform: 'capitalize' 
                }}>
                  {task.priority}
                </span>
              </div>
            ))}
            {tasks.filter(t => t.status !== 'done').length === 0 && (
              <div style={{ padding: '30px 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13, border: `1.5px dashed ${THEME.border}`, borderRadius: 12 }}>
                No active development tasks assigned.
              </div>
            )}
          </div>
        </div>

        {/* Announcements list */}
        <div style={{ 
          background: THEME.cardBg, 
          backdropFilter: 'blur(20px)',
          borderRadius: 16, 
          padding: 24, 
          border: `1px solid ${THEME.border}`,
          boxShadow: 'var(--glass-shadow)'
        }}>
          <h3 style={{ margin: '0 0 18px', fontSize: 16, fontWeight: 700, color: THEME.textPrimary, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Bell size={18} color="var(--warning)" /> System Notifications
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {announcements.map(a => (
              <div key={a.id} style={{ display: 'flex', gap: 12, padding: '12px 14px', background: 'rgba(255,255,255,0.02)', borderRadius: 12, border: `1px solid ${THEME.border}` }}>
                <div style={{
                  width: 8, 
                  height: 8, 
                  borderRadius: '50%',
                  background: a.type === 'alert' ? 'var(--warning)' : a.type === 'learning' ? 'var(--cyan)' : 'var(--primary-light)',
                  marginTop: 6, 
                  flexShrink: 0,
                }} />
                <div>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: THEME.textPrimary, lineHeight: 1.4 }}>{a.title}</p>
                  <p style={{ margin: '4px 0 0', fontSize: 10, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {a.type} · {a.time}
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
