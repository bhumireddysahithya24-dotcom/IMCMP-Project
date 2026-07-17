import React from 'react';
import { BookOpen, GraduationCap, Calendar } from 'lucide-react';

const THEME = {
  primary: 'var(--primary)',
  secondary: 'var(--cyan)',
  glassBg: 'var(--bg-card)',
  glassBorder: 'var(--border-color)',
  glowShadow: 'var(--glass-shadow)',
  textPrimary: 'var(--text-primary)',
  textSecondary: 'var(--text-secondary)',
  neutralText: 'var(--text-muted)'
};

export default function LearningHub({
  role,
  courses,
  assignments,
  handleCompleteModule,
  handleSubmitAssignment
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }} className="animate-fade-in">
      {/* Header */}
      <div style={{ 
        paddingBottom: 18, 
        borderBottom: `1px solid var(--border-color)` 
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
          LMS Learning Hub
        </h1>
        <p style={{ margin: '4px 0 0', color: THEME.neutralText, fontSize: 13 }}>
          Advance your skill vector through digital courseware and submit core milestones.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 20, alignItems: 'start' }}>
        {/* Course Directory */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: THEME.textPrimary, display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookOpen size={18} color="var(--primary-light)" /> Assigned Cohort Curriculum
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {courses.map(course => (
              <div 
                key={course.id} 
                style={{ 
                  background: THEME.glassBg, 
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  borderRadius: 16, 
                  padding: 20, 
                  border: `1px solid ${THEME.glassBorder}`, 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 18,
                  boxShadow: THEME.glowShadow,
                  transition: 'var(--transition-smooth)'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.borderColor = 'var(--border-color-hover)';
                  e.currentTarget.style.boxShadow = `0 8px 24px rgba(99, 102, 241, 0.1)`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = THEME.glassBorder;
                  e.currentTarget.style.boxShadow = THEME.glowShadow;
                }}
              >
                {/* Glowing icon container */}
                <div style={{ 
                  width: 48, 
                  height: 48, 
                  borderRadius: 12, 
                  background: `${course.color}15`, 
                  border: `1px solid ${course.color}35`,
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontSize: 22,
                  boxShadow: `0 0 10px ${course.color}10`
                }}>
                  {course.icon}
                </div>

                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: THEME.textPrimary }}>{course.title}</h4>
                  <p style={{ margin: '6px 0 0', fontSize: 12, color: THEME.textSecondary }}>
                    Progress: <span style={{ fontWeight: 750, color: 'var(--primary-light)' }}>{course.completed}</span> of {course.modules} modules
                  </p>
                  
                  {/* Glowing progress track */}
                  <div style={{ marginTop: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: 100, height: 8, overflow: 'hidden' }}>
                    <div style={{ 
                      width: `${course.progress}%`, 
                      height: 8, 
                      borderRadius: 100, 
                      background: `linear-gradient(90deg, var(--primary), var(--cyan))`, 
                      transition: 'width 0.4s ease' 
                    }} />
                  </div>
                </div>

                <div>
                  {role === 'intern' && (
                    <button
                      onClick={() => handleCompleteModule(course.id)}
                      disabled={course.completed >= course.modules}
                      style={{
                        background: course.completed >= course.modules ? 'rgba(255,255,255,0.02)' : `linear-gradient(135deg, var(--primary), var(--accent))`,
                        color: course.completed >= course.modules ? 'var(--text-muted)' : 'white',
                        border: course.completed >= course.modules ? '1px solid var(--border-color)' : 'none', 
                        borderRadius: 8, 
                        padding: '9px 14px', 
                        fontSize: 12, 
                        fontWeight: 700, 
                        cursor: course.completed >= course.modules ? 'default' : 'pointer',
                        boxShadow: course.completed >= course.modules ? 'none' : '0 4px 12px rgba(99, 102, 241, 0.25)',
                        transition: 'var(--transition-smooth)'
                      }}
                      onMouseEnter={e => {
                        if (course.completed < course.modules) e.currentTarget.style.opacity = '0.9';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.opacity = '1';
                      }}
                    >
                      {course.completed >= course.modules ? 'Completed' : 'Study Module'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Milestone Submissions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: THEME.textPrimary, display: 'flex', alignItems: 'center', gap: 8 }}>
            <GraduationCap size={18} color="var(--cyan)" /> Milestone Deliverables
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {assignments.map(assign => {
              const isSubmitted = assign.status === 'submitted';
              return (
                <div 
                  key={assign.id} 
                  style={{ 
                    background: THEME.glassBg, 
                    borderRadius: 16, 
                    padding: 16, 
                    border: `1.5px solid ${isSubmitted ? 'rgba(16, 185, 129, 0.25)' : THEME.glassBorder}`, 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: 12,
                    boxShadow: THEME.glowShadow
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: THEME.textPrimary, width: '70%' }}>{assign.title}</span>
                    <span style={{
                      fontSize: 10, 
                      padding: '3px 8px', 
                      borderRadius: 20,
                      background: isSubmitted ? 'rgba(16, 185, 129, 0.15)' : assign.status === 'pending' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(99, 102, 241, 0.15)',
                      color: isSubmitted ? 'var(--success)' : assign.status === 'pending' ? 'var(--warning)' : 'var(--primary-light)',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em'
                    }}>
                      {assign.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `1px solid var(--border-color)`, paddingTop: 10 }}>
                    <span style={{ fontSize: 11, color: THEME.neutralText, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Calendar size={11} /> Due: {assign.dueDate}
                    </span>
                    {role === 'intern' && !isSubmitted && (
                      <button
                        onClick={() => handleSubmitAssignment(assign.id)}
                        style={{ 
                          background: 'var(--success)', 
                          color: 'white', 
                          border: 'none', 
                          borderRadius: 8, 
                          padding: '6px 12px', 
                          fontSize: 11, 
                          fontWeight: 700, 
                          cursor: 'pointer',
                          boxShadow: '0 2px 6px rgba(16, 185, 129, 0.25)',
                          transition: 'var(--transition-smooth)'
                        }}
                        onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
                        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                      >
                        Submit Project
                      </button>
                    )}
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
