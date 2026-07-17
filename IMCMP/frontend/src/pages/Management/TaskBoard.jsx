import React from 'react';
import { Plus, Trash2, Calendar, User, Tag } from 'lucide-react';

const THEME = {
  primary: 'var(--primary)',
  success: 'var(--success)',
  warning: 'var(--warning)',
  danger: 'var(--danger)',
  textPrimary: 'var(--text-primary)',
  textSecondary: 'var(--text-secondary)',
  border: 'var(--border-color)',
  cardBg: 'var(--bg-card)',
  bgTodo: 'rgba(15, 23, 42, 0.25)',
  bgInprogress: 'rgba(79, 70, 229, 0.05)',
  bgDone: 'rgba(16, 185, 129, 0.03)',
  colBorderTodo: 'var(--border-color)',
  colBorderInprogress: 'rgba(99, 102, 241, 0.25)',
  colBorderDone: 'rgba(16, 185, 129, 0.2)'
};

const priorityColors = { high: 'var(--danger)', medium: 'var(--warning)', low: 'var(--success)' };

export default function TaskBoard({
  role,
  taskFilter,
  setTaskFilter,
  setTaskModalOpen,
  activeFilteredTasks,
  handleDeleteTask,
  handleMoveTask
}) {
  const columns = [
    { id: 'todo', label: 'To Do', color: 'var(--text-muted)', bg: THEME.bgTodo, borderColor: THEME.colBorderTodo },
    { id: 'inprogress', label: 'In Progress', color: 'var(--primary-light)', bg: THEME.bgInprogress, borderColor: THEME.colBorderInprogress },
    { id: 'done', label: 'Done', color: 'var(--success)', bg: THEME.bgDone, borderColor: THEME.colBorderDone }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }} className="animate-fade-in">
      {/* Board Header controls */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        paddingBottom: 18,
        borderBottom: `1px solid ${THEME.border}`
      }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 850, color: THEME.textPrimary, margin: 0, letterSpacing: '-0.02em' }}>Task Board</h1>
          <p style={{ margin: '4px 0 0', color: THEME.textSecondary, fontSize: 13 }}>
            Track task progress, allocate team members, and manage sprint items.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <select 
            value={taskFilter} 
            onChange={e => setTaskFilter(e.target.value)} 
            className="modern-input"
            style={{ 
              padding: '8px 14px', 
              fontSize: 13, 
              fontWeight: 600,
              cursor: 'pointer',
              background: '#0d1320'
            }}
          >
            <option value="all">All Sprints</option>
            <option value="mine">Assigned to Me</option>
          </select>
          {(role === 'admin' || role === 'mentor') && (
            <button 
              onClick={() => setTaskModalOpen(true)} 
              className="btn-primary"
              style={{ padding: '9px 16px', fontSize: 13 }}
            >
              <Plus size={16} /> New Task
            </button>
          )}
        </div>
      </div>

      {/* Kanban Board columns */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, alignItems: 'start' }}>
        {columns.map(col => {
          const colTasks = activeFilteredTasks.filter(t => t.status === col.id);
          return (
            <div 
              key={col.id} 
              style={{ 
                background: col.bg, 
                backdropFilter: 'blur(20px)',
                borderRadius: 16, 
                padding: 18, 
                border: `1px solid ${col.borderColor}`, 
                minHeight: '65vh',
                display: 'flex',
                flexDirection: 'column',
                gap: 16
              }}
            >
              {/* Column Title and Counter */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 6 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: col.color, boxShadow: `0 0 8px ${col.color}` }} />
                  <span style={{ fontSize: 15, fontWeight: 800, color: THEME.textPrimary }}>{col.label}</span>
                </div>
                <span style={{ 
                  fontSize: 12, 
                  background: col.color + '15', 
                  color: col.color, 
                  borderRadius: 20, 
                  padding: '2px 10px', 
                  fontWeight: 700 
                }}>
                  {colTasks.length}
                </span>
              </div>

              {/* Task list inside column */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {colTasks.map(task => (
                  <div 
                    key={task.id} 
                    style={{ 
                      background: THEME.cardBg, 
                      borderRadius: 12, 
                      padding: 16, 
                      border: `1px solid ${THEME.border}`, 
                      display: 'flex', 
                      flexDirection: 'column', 
                      gap: 12,
                      boxShadow: 'var(--glass-shadow)',
                      transition: 'var(--transition-smooth)'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.borderColor = col.borderColor;
                      e.currentTarget.style.boxShadow = `0 8px 24px rgba(0,0,0,0.3)`;
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'none';
                      e.currentTarget.style.borderColor = THEME.border;
                      e.currentTarget.style.boxShadow = 'var(--glass-shadow)';
                    }}
                  >
                    {/* Priority Tag & Actions */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ 
                        fontSize: 10, 
                        padding: '3px 8px', 
                        borderRadius: 4, 
                        background: priorityColors[task.priority] + '18', 
                        color: priorityColors[task.priority], 
                        fontWeight: 750, 
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em'
                      }}>
                        {task.priority}
                      </span>
                      {(role === 'admin' || role === 'mentor') && (
                        <button 
                          onClick={() => handleDeleteTask(task.id)} 
                          style={{ 
                            background: 'none', 
                            border: 'none', 
                            color: 'var(--text-muted)', 
                            cursor: 'pointer', 
                            padding: 2,
                            display: 'flex',
                            alignItems: 'center',
                            transition: 'var(--transition-smooth)'
                          }}
                          onMouseEnter={e => e.currentTarget.style.color = THEME.danger}
                          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>

                    {/* Title */}
                    <h4 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: THEME.textPrimary, lineHeight: 1.4 }}>
                      {task.title}
                    </h4>

                    {/* Description */}
                    {task.description && (
                      <p style={{ margin: 0, fontSize: 12, color: THEME.textSecondary, lineHeight: 1.5 }}>
                        {task.description}
                      </p>
                    )}

                    {/* Tags */}
                    {task.tags && task.tags.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {task.tags.map(tag => (
                          <span 
                            key={tag} 
                            style={{ 
                              fontSize: 10, 
                              padding: '2px 8px', 
                              borderRadius: 4, 
                              background: 'rgba(255,255,255,0.03)', 
                              border: '1px solid var(--border-color)',
                              color: 'var(--text-secondary)', 
                              fontWeight: 600,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 3
                            }}
                          >
                            <Tag size={10} style={{ color: 'var(--text-muted)' }} /> {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Footer: Date & Assignee */}
                    <div style={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      gap: 8,
                      borderTop: `1px solid var(--border-color)`, 
                      paddingTop: 10, 
                      marginTop: 4 
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: 'var(--text-muted)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Calendar size={11} /> {task.dueDate}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600, color: 'var(--text-secondary)' }}>
                          <User size={11} /> {task.assignee?.name}
                        </span>
                      </div>

                      {/* State transitions */}
                      <div style={{ display: 'flex', gap: 5, justifyContent: 'flex-end', marginTop: 4 }}>
                        {col.id !== 'todo' && (
                          <button 
                            onClick={() => handleMoveTask(task.id, 'todo')} 
                            style={{ 
                              fontSize: 10, 
                              padding: '4px 8px', 
                              borderRadius: 6, 
                              border: `1px solid var(--border-color)`, 
                              background: 'rgba(255,255,255,0.02)', 
                              color: 'var(--text-secondary)', 
                              cursor: 'pointer',
                              fontWeight: 650,
                              transition: 'var(--transition-smooth)'
                            }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--text-secondary)'}
                            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-color)'}
                          >
                            To Do
                          </button>
                        )}
                        {col.id !== 'inprogress' && (
                          <button 
                            onClick={() => handleMoveTask(task.id, 'inprogress')} 
                            style={{ 
                              fontSize: 10, 
                              padding: '4px 8px', 
                              borderRadius: 6, 
                              border: `1px solid rgba(99, 102, 241, 0.3)`, 
                              background: 'rgba(99, 102, 241, 0.1)', 
                              color: 'var(--primary-light)', 
                              cursor: 'pointer',
                              fontWeight: 650,
                              transition: 'var(--transition-smooth)'
                            }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(99, 102, 241, 0.2)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'rgba(99, 102, 241, 0.1)'}
                          >
                            In Dev
                          </button>
                        )}
                        {col.id !== 'done' && (
                          <button 
                            onClick={() => handleMoveTask(task.id, 'done')} 
                            style={{ 
                              fontSize: 10, 
                              padding: '4px 8px', 
                              borderRadius: 6, 
                              border: `1px solid rgba(16, 185, 129, 0.3)`, 
                              background: 'rgba(16, 185, 129, 0.1)', 
                              color: 'var(--success)', 
                              cursor: 'pointer',
                              fontWeight: 650,
                              transition: 'var(--transition-smooth)'
                            }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(16, 185, 129, 0.2)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'rgba(16, 185, 129, 0.1)'}
                          >
                            Done
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {colTasks.length === 0 && (
                  <div style={{ 
                    padding: '40px 10px', 
                    textAlign: 'center', 
                    color: 'var(--text-muted)', 
                    fontSize: 12, 
                    border: `1.5px dashed var(--border-color)`, 
                    borderRadius: 12 
                  }}>
                    No tasks in this section
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
