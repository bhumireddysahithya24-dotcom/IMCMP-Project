import React from 'react';
import { ChartColumn, Clock, Target, Award, Printer, CircleCheck } from 'lucide-react';
import { 
  AreaChart, Area, PieChart, Pie, Cell, Tooltip, 
  CartesianGrid, XAxis, YAxis, ResponsiveContainer 
} from 'recharts';

const THEME = {
  primary: 'var(--primary)',
  secondary: 'var(--cyan)',
  accent: 'var(--bg-sidebar)',
  textPrimary: 'var(--text-primary)',
  textSecondary: 'var(--text-secondary)',
  border: 'var(--border-color)',
  cardBg: 'var(--bg-card)',
  bgHover: 'rgba(255, 255, 255, 0.02)'
};

function StatCard({ label, value, icon: Icon, color }) {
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
      gap: 10,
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
        <div style={{ width: 38, height: 38, borderRadius: 10, background: color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={18} color={color} />
        </div>
      </div>
      <span style={{ fontSize: 30, fontWeight: 800, color: THEME.textPrimary, lineHeight: 1, letterSpacing: '-0.02em' }}>{value}</span>
    </div>
  );
}

export default function Analytics({
  completedTasksCount,
  totalHoursLogged,
  averageLmsProgress,
  averageSkillScore,
  weeklyProgress,
  pieDataMapped,
  skills
}) {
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
            Analytics & Reports
          </h1>
          <p style={{ margin: '4px 0 0', color: THEME.textSecondary, fontSize: 13 }}>
            Review aggregate learning metrics, completed deliverables, and engineering skill mappings.
          </p>
        </div>
        <button 
          onClick={() => window.print()} 
          className="btn-secondary"
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 6,
            fontSize: 13
          }}
        >
          <Printer size={15} /> Export PDF Report
        </button>
      </div>

      {/* Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
        <StatCard label="Tasks Completed" value={completedTasksCount} icon={CircleCheck} color="var(--success)" />
        <StatCard label="Hours Spent" value={`${totalHoursLogged} hrs`} icon={Clock} color="var(--primary-light)" />
        <StatCard label="LMS Aggregate Progress" value={`${averageLmsProgress}%`} icon={Target} color="var(--cyan)" />
        <StatCard label="Technical skill rating" value={`${averageSkillScore}%`} icon={Award} color="var(--accent)" />
      </div>

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 20 }}>
        {/* Weekly Productivity Area Chart */}
        <div style={{ 
          background: THEME.cardBg, 
          backdropFilter: 'blur(20px)',
          borderRadius: 16, 
          padding: 24, 
          border: `1px solid ${THEME.border}`,
          boxShadow: 'var(--glass-shadow)'
        }}>
          <h3 style={{ margin: '0 0 20px', fontSize: 15, fontWeight: 800, color: THEME.textPrimary, display: 'flex', alignItems: 'center', gap: 8 }}>
            <ChartColumn size={18} color="var(--primary-light)" /> Weekly Performance Metrics
          </h3>
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={weeklyProgress}>
              <defs>
                <linearGradient id="analyticsAmberGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', borderRadius: 12, border: `1px solid ${THEME.border}`, color: 'var(--text-primary)', fontSize: 13 }} />
              <Area type="monotone" dataKey="tasks" stroke="var(--primary)" fill="url(#analyticsAmberGrad)" name="Tasks Completed" strokeWidth={2} />
              <Area type="monotone" dataKey="hours" stroke="var(--cyan)" fill="none" strokeDasharray="4 4" name="Hours Logged" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Task Pie Chart */}
        <div style={{ 
          background: THEME.cardBg, 
          backdropFilter: 'blur(20px)',
          borderRadius: 16, 
          padding: 24, 
          border: `1px solid ${THEME.border}`,
          boxShadow: 'var(--glass-shadow)'
        }}>
          <h3 style={{ margin: '0 0 20px', fontSize: 15, fontWeight: 800, color: THEME.textPrimary }}>
            Task Distribution Summary
          </h3>
          <ResponsiveContainer width="100%" height={230}>
            <PieChart>
              <Pie 
                data={pieDataMapped} 
                dataKey="value" 
                nameKey="name" 
                cx="50%" 
                cy="50%" 
                outerRadius={80} 
                label={{ fill: 'var(--text-primary)', fontSize: 11, fontWeight: 600 }}
              >
                {pieDataMapped.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: 'var(--bg-card)', borderRadius: 12, border: `1px solid ${THEME.border}`, color: 'var(--text-primary)', fontSize: 13 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Skill list panel */}
      <div style={{ 
        background: THEME.cardBg, 
        backdropFilter: 'blur(20px)',
        borderRadius: 16, 
        padding: 24, 
        border: `1px solid ${THEME.border}`,
        boxShadow: 'var(--glass-shadow)'
      }}>
        <h3 style={{ margin: '0 0 20px', fontSize: 15, fontWeight: 800, color: THEME.textPrimary }}>
          Verified Skill Metric Vector
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
          {skills.map(s => (
            <div key={s.skill} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700 }}>
                <span style={{ color: THEME.textPrimary }}>{s.skill}</span>
                <span style={{ color: 'var(--primary-light)' }}>{s.value}%</span>
              </div>
              <div style={{ height: 8, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: 100, overflow: 'hidden' }}>
                <div style={{ 
                  height: 8, 
                  background: `linear-gradient(90deg, var(--primary), var(--accent))`, 
                  borderRadius: 100, 
                  width: `${s.value}%`,
                  transition: 'width 0.4s ease' 
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
