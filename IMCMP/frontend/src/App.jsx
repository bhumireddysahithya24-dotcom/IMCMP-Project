import { useState, useRef, useEffect } from 'react';
import {
  LayoutDashboard, SquareCheck, BrainCircuit, BookOpen, ChartColumn,
  MessageSquare, Award, Bell, Search, ChevronRight,
  TrendingUp, Clock, Target, Zap, Plus, Send, Bot, User,
  Briefcase, Download, CircleCheck, Activity, Lock, Trash2,
  LogOut, PlusCircle, Printer, Check
} from 'lucide-react';
import {
  BarChart, Bar, AreaChart, Area, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { loadAuth, saveAuth, clearAuth } from './auth';
import { apiGet, apiPost, apiPatch, apiDelete } from './api';
import Dashboard from './pages/Management/Dashboard.jsx';
import TaskBoard from './pages/Management/TaskBoard.jsx';
import AdminPanel from './pages/Management/AdminPanel.jsx';
import LearningHub from './pages/Education/LearningHub.jsx';
import AIAssistant from './pages/Education/AIAssistant.jsx';
import TeamChat from './pages/Community/TeamChat.jsx';
import Analytics from './pages/Achievements/Analytics.jsx';
import Certificates from './pages/Achievements/Certificates.jsx';
import Login from './components/Login.jsx';
import LoginFixed from './pages/LoginFixed.jsx';

const PALETTE = {
  primary: 'var(--primary)',
  primaryLight: 'var(--primary-light)',
  accent: 'var(--accent)',
  teal: 'var(--cyan)',
  purple: 'var(--accent)',
  success: 'var(--success)',
  warning: 'var(--warning)',
  danger: 'var(--danger)',
  sidebarBg: 'var(--bg-sidebar)',
  pageBg: 'var(--bg-app)',
};

const priorityColors = { high: 'var(--danger)', medium: 'var(--warning)', low: 'var(--success)' };

// Sidebar Component
function Sidebar({ active, setActive, role, onLogout, user }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'Task Board', icon: SquareCheck },
    { id: 'ai', label: 'AI Assistant', icon: BrainCircuit },
    { id: 'learning', label: 'Learning Hub', icon: BookOpen },
    { id: 'analytics', label: 'Analytics', icon: ChartColumn },
    { id: 'team', label: 'Team & Chat', icon: MessageSquare },
    { id: 'certs', label: 'Certificates', icon: Award },
    ...(role === 'admin' || role === 'mentor' ? [{ id: 'admin', label: 'Admin Panel', icon: Activity }] : []),
  ];

  return (
    <div style={{ 
      width: 230, 
      background: 'var(--bg-sidebar)', 
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderRight: '1px solid var(--border-color)',
      height: '100vh', 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      display: 'flex', 
      flexDirection: 'column', 
      zIndex: 100, 
      flexShrink: 0 
    }}>
      <div style={{ padding: '24px 18px 18px', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 15px var(--primary-glow)' }}>
            <Briefcase size={18} color='white' />
          </div>
          <div>
            <p style={{ margin: 0, fontSize: 15, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1 }}>InternPortal</p>
            <p style={{ margin: 0, fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Workspace Panel</p>
          </div>
        </div>
      </div>

      {/* Removed manual role switcher; UI follows authenticated JWT role only */}
      <div style={{ padding: '14px', borderBottom: '1px solid var(--border-color)' }}>
        <p style={{ margin: '0 0 8px', fontSize: 10, color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Signed in as
        </p>
        <div style={{ display: 'flex', gap: 5, background: 'rgba(255,255,255,0.03)', padding: 3, borderRadius: 8 }}>
          <button
            type="button"
            style={{
              flex: 1,
              padding: '6px 4px',
              borderRadius: 6,
              border: 'none',
              background: 'var(--primary)',
              color: 'white',
              cursor: 'default',
              fontSize: 11,
              fontWeight: 650,
              textTransform: 'capitalize',
              transition: 'all 0.2s ease'
            }}
          >
            {role}
          </button>
        </div>
      </div>

      <nav style={{ flex: 1, padding: '15px 10px', overflowY: 'auto' }}>
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button 
              key={item.id} 
              onClick={() => setActive(item.id)} 
              style={{ 
                width: '100%', 
                display: 'flex', 
                alignItems: 'center', 
                gap: 11, 
                padding: '10px 12px', 
                borderRadius: 8, 
                border: 'none', 
                background: isActive ? 'rgba(99, 102, 241, 0.15)' : 'transparent', 
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)', 
                cursor: 'pointer', 
                marginBottom: 4, 
                textAlign: 'left', 
                transition: 'all 0.2s ease',
                borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent'
              }}
              onMouseEnter={(e) => {
                if(!isActive) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if(!isActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              <Icon size={17} style={{ color: isActive ? 'var(--primary-light)' : 'inherit' }} />
              <span style={{ fontSize: 13, fontWeight: isActive ? 600 : 500 }}>{item.label}</span>
              {isActive && <ChevronRight size={14} style={{ marginLeft: 'auto', color: 'var(--text-muted)' }} />}
            </button>
          );
        })}
      </nav>

      <div style={{ padding: '16px 14px', borderTop: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: 'white', boxShadow: '0 0 10px rgba(139, 92, 246, 0.3)' }}>
            {user?.avatarInitials || 'U'}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</p>
            <p style={{ margin: 0, fontSize: 11, color: 'var(--text-muted)', textTransform: 'capitalize' }}>{role} · {user?.department}</p>
          </div>
        </div>
        <button 
          onClick={onLogout} 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 6, 
            background: 'rgba(255,255,255,0.04)', 
            color: 'var(--text-secondary)', 
            border: '1px solid var(--border-color)', 
            borderRadius: 8, 
            padding: '8px 10px', 
            fontSize: 11, 
            cursor: 'pointer', 
            fontWeight: 600, 
            width: '100%', 
            justifyContent: 'center',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
            e.currentTarget.style.color = 'var(--danger)';
            e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
            e.currentTarget.style.color = 'var(--text-secondary)';
            e.currentTarget.style.borderColor = 'var(--border-color)';
          }}
        >
          <LogOut size={13} /> Log Out
        </button>
      </div>
    </div>
  );
}

// Modal dialog styling helpers
const modalOverlayStyle = {
  position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
  background: 'rgba(5, 7, 12, 0.75)', backdropFilter: 'blur(8px)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
};

const modalContentStyle = {
  background: 'var(--bg-card)', 
  border: '1px solid var(--border-color)',
  borderRadius: 16, 
  width: 440, 
  padding: 24,
  boxShadow: 'var(--glass-shadow)',
  display: 'flex', flexDirection: 'column', gap: 18
};

export default function App() {
  const [auth, setAuth] = useState(() => loadAuth());

  const [currentUser, setCurrentUser] = useState(auth?.user);
  const [role, setRole] = useState(auth?.user?.role || 'intern');
  const [activeView, setActiveView] = useState('dashboard');
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  // Role is determined only from the authenticated JWT (auth.user.role).
  // Manual "View as Role" override removed to keep fixed-login pages consistent.
  useEffect(() => {
    if (auth?.user) {
      setRole(auth.user.role);
      setCurrentUser(auth.user);
    }
  }, [auth]);

  useEffect(() => {
    // Valid view check when role toggles
    const allowed = newRoleAllowedNav(role);
    if (!allowed.includes(activeView)) {
      setActiveView(role === 'admin' ? 'admin' : 'dashboard');
    }
  }, [role]);

  function newRoleAllowedNav(r) {
    if (r === 'admin') return ['dashboard', 'tasks', 'ai', 'learning', 'analytics', 'team', 'certs', 'admin'];
    if (r === 'mentor') return ['dashboard', 'tasks', 'ai', 'learning', 'analytics', 'team', 'admin'];
    return ['dashboard', 'tasks', 'ai', 'learning', 'analytics', 'team', 'certs'];
  }

  // --- LOCAL IN-MEMORY STATES ---

  // 1. Tasks state
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Build REST API for user auth', status: 'inprogress', priority: 'high', dueDate: '2026-06-28', assignee: { name: 'Riya S.', avatarInitials: 'RS' }, tags: ['Backend', 'Node.js'] },
    { id: 2, title: 'Design intern onboarding flow', status: 'todo', priority: 'medium', dueDate: '2026-06-30', assignee: { name: 'Aditya K.', avatarInitials: 'AK' }, tags: ['Design', 'UX'] },
    { id: 3, title: 'Write unit tests for task module', status: 'todo', priority: 'low', dueDate: '2026-07-02', assignee: { name: 'Arjun Ghosh', avatarInitials: 'AG' }, tags: ['Testing'] },
    { id: 4, title: 'Set up PostgreSQL schema', status: 'inprogress', priority: 'high', dueDate: '2026-06-27', assignee: { name: 'Arjun Ghosh', avatarInitials: 'AG' }, tags: ['Database'] },
    { id: 5, title: 'Integrate Socket.IO for chat', status: 'done', priority: 'high', dueDate: '2026-06-25', assignee: { name: 'Arjun Ghosh', avatarInitials: 'AG' }, tags: ['Backend', 'Realtime'] },
    { id: 6, title: 'Deploy to Docker container', status: 'done', priority: 'medium', dueDate: '2026-06-24', assignee: { name: 'Priya M.', avatarInitials: 'PM' }, tags: ['DevOps'] }
  ]);
  const [taskFilter, setTaskFilter] = useState('all');

  // 2. Weekly logs state (for productivity chart)
  const [weeklyProgress, setWeeklyProgress] = useState([
    { week: 'Wk 1', tasks: 3, hours: 18 },
    { week: 'Wk 2', tasks: 5, hours: 22 },
    { week: 'Wk 3', tasks: 4, hours: 20 },
    { week: 'Wk 4', tasks: 8, hours: 28 },
    { week: 'Wk 5', tasks: 6, hours: 24 },
    { week: 'Wk 6', tasks: 9, hours: 32 }
  ]);

  // 3. Skills state
  const [skills, setSkills] = useState([
    { skill: 'React', value: 78 },
    { skill: 'Node.js', value: 65 },
    { skill: 'SQL', value: 72 },
    { skill: 'Git', value: 88 },
    { skill: 'Docker', value: 45 },
    { skill: 'Testing', value: 60 }
  ]);

  // 4. Evaluations radar data
  const [radarData, setRadarData] = useState([
    { subject: 'Communication', A: 80 },
    { subject: 'Technical', A: 75 },
    { subject: 'Problem Solving', A: 85 },
    { subject: 'Teamwork', A: 90 },
    { subject: 'Initiative', A: 70 },
    { subject: 'Delivery', A: 82 }
  ]);

  // 5. Announcements state
  const [announcements, setAnnouncements] = useState([
    { id: 1, title: 'Sprint Review — Friday 4PM', type: 'event', time: '2h ago' },
    { id: 2, title: 'New LMS module: Advanced React Patterns', type: 'learning', time: '5h ago' },
    { id: 3, title: 'Midterm evaluations open until July 5', type: 'alert', time: '1d ago' }
  ]);

  // 6. LMS Courses state
  const [courses, setCourses] = useState([
    { id: 1, title: "Introduction to Node.js & Express", icon: "🟢", color: "#10b981", modules: 8, completed: 5, progress: 62 },
    { id: 2, title: "Advanced React Patterns", icon: "⚛️", color: "#3b82f6", modules: 12, completed: 8, progress: 66 },
    { id: 3, title: "Docker & Containerization", icon: "🐳", color: "#0ea5e9", modules: 6, completed: 2, progress: 33 }
  ]);

  // 7. LMS Assignments state
  const [assignments, setAssignments] = useState([
    { id: 1, title: "Build REST API User Auth", status: "pending", dueDate: "2026-06-28" },
    { id: 2, title: "UI Test Suite Implementation", status: "not_started", dueDate: "2026-07-02" },
    { id: 3, title: "Dockerize Web Application", status: "not_started", dueDate: "2026-07-08" }
  ]);

  // 8. Gamification Badges state
  const [badges, setBadges] = useState([
    { id: 1, name: "First Task Completed", emoji: "✅", color: "#10b981", earned: true },
    { id: 2, name: "Super Learner", emoji: "📚", color: "#3b82f6", earned: true },
    { id: 3, name: "Code Quality Champion", emoji: "🏆", color: "#f59e0b", earned: false },
    { id: 4, name: "Team Player", emoji: "🤝", color: "#8b5cf6", earned: false }
  ]);

  // 9. Digital certificates state
  const [certificates, setCertificates] = useState([]);

  // 10. Channel chat messages state
  const [chatChannels, setChatChannels] = useState({
    team: [
      { id: 1, author: { name: 'Aditya K.', avatarInitials: 'AK' }, content: 'Hey guys, did we deploy the frontend?', createdAt: new Date(Date.now() - 3600000) },
      { id: 2, author: { name: 'Riya S.', avatarInitials: 'RS' }, content: 'Yes! It is running on Vite locally.', createdAt: new Date(Date.now() - 1800000) },
      { id: 3, author: { name: 'Mentor User', avatarInitials: 'ME' }, content: 'Looking good! Make sure to update your logs in the dashboard.', createdAt: new Date(Date.now() - 600000) }
    ],
    general: [
      { id: 1, author: { name: 'Admin User', avatarInitials: 'AD' }, content: 'Welcome everyone to Batch 2026!', createdAt: new Date(Date.now() - 7200000) }
    ],
    help: [
      { id: 1, author: { name: 'Arjun Ghosh', avatarInitials: 'AG' }, content: 'Does anyone have the Docker daemon running?', createdAt: new Date(Date.now() - 1200000) }
    ]
  });

  // 11. Roster of portal users
  const [members, setMembers] = useState([
    { id: 1, name: 'Arjun Ghosh', role: 'intern', department: 'Backend', status: 'online', avatarInitials: 'AG', progress: 50 },
    { id: 2, name: 'Priya Mishra', role: 'intern', department: 'QA', status: 'online', avatarInitials: 'PM', progress: 75 },
    { id: 3, name: 'Aditya K.', role: 'intern', department: 'Design', status: 'online', avatarInitials: 'AK', progress: 35 },
    { id: 4, name: 'Riya S.', role: 'intern', department: 'Backend', status: 'away', avatarInitials: 'RS', progress: 80 },
    { id: 5, name: 'Mentor User', role: 'mentor', department: 'Engineering', status: 'online', avatarInitials: 'ME' },
    { id: 6, name: 'Admin User', role: 'admin', department: 'Management', status: 'online', avatarInitials: 'AD' }
  ]);

  // AI Chat Messages state
  const [aiChat, setAiChat] = useState([
    { role: 'assistant', content: "Hello! I am your AI Virtual Mentor. I can assist you with coding questions, project recommendations, policy rules, and system guides. Type a prompt below to get started!" }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Team chat channel selection
  const [activeChannel, setActiveChannel] = useState('team');


  // Modals States
  const [logModalOpen, setLogModalOpen] = useState(false);
  const [logHours, setLogHours] = useState('');
  const [logTasks, setLogTasks] = useState('');

  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'medium', dueDate: '', tags: '', assigneeName: 'Arjun Ghosh' });

  const [userModalOpen, setUserModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'intern', department: 'Engineering' });

  // Chat Input State
  const [chatInput, setChatInput] = useState('');

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiChat, chatChannels, activeChannel]);

  // --- DYNAMIC DERIVED METRICS ---

  // Calculated from tasks completed vs total tasks
  const completedTasksCount = tasks.filter(t => t.status === 'done').length;
  const inProgressTasksCount = tasks.filter(t => t.status === 'inprogress').length;
  const pendingTasksCount = tasks.filter(t => t.status === 'todo').length;

  const totalTasksCount = tasks.length;
  const taskCompletionRate = totalTasksCount ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

  // LMS Progress Average
  const lmsProgressSum = courses.reduce((sum, c) => sum + c.progress, 0);
  const averageLmsProgress = courses.length ? Math.round(lmsProgressSum / courses.length) : 0;

  // Overall combined progress
  const overallProgress = Math.round((taskCompletionRate + averageLmsProgress) / 2);

  // Total logged hours
  const totalHoursLogged = weeklyProgress.reduce((sum, w) => sum + w.hours, 0);

  // Skill Score average
  const averageSkillScore = skills.length ? Math.round(skills.reduce((sum, s) => sum + s.value, 0) / skills.length) : 0;

  // Pie Chart Data mapping
  const pieDataMapped = [
    { name: 'Completed', value: completedTasksCount, color: '#059669' },
    { name: 'In Progress', value: inProgressTasksCount, color: '#1d4ed8' },
    { name: 'Pending', value: pendingTasksCount, color: '#f59e0b' }
  ];

  // --- HANDLER FUNCTIONS (UPDATING REACT STATE) ---

  // Log Daily Activity
  const handleLogSubmit = async (e) => {
    e.preventDefault();
    if (!logHours || !logTasks) return;

    const hours = parseInt(logHours, 10);
    const tasksCount = parseInt(logTasks, 10);

    setWeeklyProgress(prev => {
      const nextWeekName = `Wk ${prev.length + 1}`;
      return [...prev, { week: nextWeekName, tasks: tasksCount, hours }];
    });

    // Award "Super Learner" badge if they log high tasks
    if (tasksCount >= 5) {
      setBadges(prev => prev.map(b => b.id === 2 ? { ...b, earned: true } : b));
    }

    // Persist to backend (fire-and-forget, don't block UI)
    apiPost('/analytics/log', { hours, tasks: tasksCount }, auth).catch(() => {});

    setLogHours('');
    setLogTasks('');
    setLogModalOpen(false);
  };

  // Add Task
  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTask.title) return;

    const tagsArray = newTask.tags ? newTask.tags.split(',').map(t => t.trim()) : [];
    const assigneeUser = members.find(m => m.name === newTask.assigneeName) || { name: 'Unassigned', avatarInitials: 'UA' };

    const taskObj = {
      id: Date.now(),
      title: newTask.title,
      description: newTask.description,
      status: 'todo',
      priority: newTask.priority,
      dueDate: newTask.dueDate || '2026-07-15',
      assignee: { name: assigneeUser.name, avatarInitials: assigneeUser.avatarInitials },
      tags: tagsArray
    };

    setTasks(prev => [...prev, taskObj]);
    setNewTask({ title: '', description: '', priority: 'medium', dueDate: '', tags: '', assigneeName: 'Arjun Ghosh' });
    setTaskModalOpen(false);
  };

  // Move Task Kanban
  const handleMoveTask = (taskId, newStatus) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        // If task is completed and assignee is Arjun Ghosh, check badge logic
        if (newStatus === 'done' && t.assignee.name === 'Arjun Ghosh') {
          setBadges(curr => curr.map(b => b.id === 1 ? { ...b, earned: true } : b));
        }
        return { ...t, status: newStatus };
      }
      return t;
    }));
  };

  // Delete Task
  const handleDeleteTask = (taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    // Persist to backend (fire-and-forget)
    apiDelete(`/tasks/${taskId}`, auth).catch(() => {});
  };

  // Send Chat Message
  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const msg = {
      id: Date.now(),
      author: {
        name: currentUser.name,
        avatarInitials: currentUser.avatarInitials
      },
      content: chatInput,
      createdAt: new Date()
    };

    setChatChannels(prev => ({
      ...prev,
      [activeChannel]: [...prev[activeChannel], msg]
    }));

    // Persist to backend (fire-and-forget)
    apiPost('/team/messages', { channel: activeChannel, content: chatInput }, auth).catch(() => {});
    setChatInput('');
  };

  // AI Mentor Response — calls backend /api/ai/chat, falls back to local simulation
  const handleSendAiPrompt = async (e) => {
    e.preventDefault();
    if (!aiInput.trim() || aiLoading) return;

    const promptText = aiInput;
    const updatedChat = [...aiChat, { role: 'user', content: promptText }];
    setAiChat(updatedChat);
    setAiInput('');
    setAiLoading(true);

    try {
      const res = await apiPost('/ai/chat', { messages: updatedChat.map(m => ({ role: m.role, content: m.content })) }, auth);
      if (res.ok) {
        const data = await res.json();
        setAiChat(prev => [...prev, { role: 'assistant', content: data.reply }]);
        setAiLoading(false);
        return;
      }
    } catch (err) {
      // Fall through to local simulation if backend not available
    }

    // Local simulation fallback
    setTimeout(() => {
      const text = promptText.toLowerCase();
      let reply = "Hello! I am your AI Virtual Assistant. How can I help you with your internship today? I can guide you on React modules, SQLite setup, or certificate criteria.";

      if (text.includes("react") || text.includes("frontend")) {
        reply = "React is the core UI framework we use in this platform. You can find courses on 'Advanced React Patterns' in the Learning Hub. I recommend completing modules to boost your overall progress!";
      } else if (text.includes("node") || text.includes("express") || text.includes("backend")) {
        reply = "The backend codebase is structured inside `backend/src/`. You can see how Express routers handle user operations, analytics logs, and certifications.";
      } else if (text.includes("task") || text.includes("kanban") || text.includes("board")) {
        reply = "You can view your assigned tasks on the Task Board tab. You can move tasks between 'To Do', 'In Progress', and 'Done', or create new ones using the 'New task' button.";
      } else if (text.includes("hello") || text.includes("hi ") || text.includes("hey")) {
        reply = `Hi ${currentUser?.name || 'there'}! I'm your AI mentor. You are currently logged in as a ${role}. How can I assist you with your tasks or learning modules today?`;
      } else if (text.includes("certificate") || text.includes("cert")) {
        reply = "Once you complete all courses and tasks (reach 100% overall progress), you will be able to click 'Generate Digital Certificate' in the Certificates tab.";
      } else if (text.includes("help") || text.includes("how to")) {
        reply = "I can guide you on: 1) Navigating the portal 2) Updating tasks 3) Reviewing courses 4) Generating your final digital certificate. Ask me anything!";
      } else {
        reply = `I am happy to assist you with '${promptText}'! Let me know if you would like me to explain Docker containerization, mock APIs, or certificate verification codes.`;
      }

      setAiChat(prev => [...prev, { role: 'assistant', content: reply }]);
      setAiLoading(false);
    }, 600);
  };

  // LMS increment modules
  const handleCompleteModule = (courseId) => {
    setCourses(prev => prev.map(c => {
      if (c.id === courseId && c.completed < c.modules) {
        const nextCompleted = c.completed + 1;
        const progress = Math.round((nextCompleted / c.modules) * 100);
        return { ...c, completed: nextCompleted, progress };
      }
      return c;
    }));
  };

  // LMS submit assignment
  const handleSubmitAssignment = (assignId) => {
    setAssignments(prev => prev.map(a => {
      if (a.id === assignId) {
        return { ...a, status: 'submitted' };
      }
      return a;
    }));
  };

  // Generate Digital Certificate
  const handleGenerateCertificate = () => {
    const certId = "CERT-" + Math.random().toString(36).substring(2, 10).toUpperCase();
    const newCert = {
      id: Date.now(),
      title: "Full Stack Development Internship Certificate",
      certId,
      issuedAt: new Date().toISOString().split('T')[0],
      issuer: "InternPortal Academy"
    };

    setCertificates([newCert]);
    // Earn badge for completing program
    setBadges(prev => prev.map(b => b.id === 3 ? { ...b, earned: true } : b));
  };

  // Register User
  const handleCreateUser = (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email || !newUser.password) return;

    const addedUser = {
      id: Date.now(),
      name: newUser.name,
      role: newUser.role,
      department: newUser.department,
      status: 'online',
      avatarInitials: newUser.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
      progress: 0
    };

    setMembers(prev => [...prev, addedUser]);
    setNewUser({ name: '', email: '', password: '', role: 'intern', department: 'Engineering' });
    setUserModalOpen(false);
    alert(`${addedUser.name} registered successfully as a ${addedUser.role}!`);
  };

  const handleLogout = () => {
    clearAuth();
    setAuth(null);
    setCurrentUser(null);
  };

  // Fixed-role auto-login pages (no manual password entry)
  // Uses existing seeded users from backend:
  // intern@portal.com / password123
  // mentor@portal.com / password123
  // admin@portal.com / password123
  if (!auth) {
    const path = window.location.pathname || '/';
    const fixedMatch = path.match(/^\/login\/(intern|mentor|admin)\/?$/);
    if (fixedMatch) {
      const fixedRole = fixedMatch[1];
      return (
        <LoginFixed
          role={fixedRole}
          navigateToApp={(a) => {
            setAuth(a);
            setCurrentUser(a.user);
            setRole(a.user?.role || fixedRole);
          }}
        />
      );
    }

    return <Login onLogin={(a) => { setAuth(a); setCurrentUser(a.user); setRole(a.user?.role || 'intern'); }} />;
  }

  const activeFilteredTasks = taskFilter === 'mine' ? tasks.filter(t => t.assignee.name === currentUser.name) : tasks;

  // View layouts

  const views = {
    dashboard: (
      <Dashboard
        currentUser={currentUser}
        role={role}
        completedTasksCount={completedTasksCount}
        inProgressTasksCount={inProgressTasksCount}
        totalHoursLogged={totalHoursLogged}
        overallProgress={overallProgress}
        averageSkillScore={averageSkillScore}
        weeklyProgress={weeklyProgress}
        radarData={radarData}
        tasks={tasks}
        announcements={announcements}
        setLogModalOpen={setLogModalOpen}
        setActiveView={setActiveView}
        priorityColors={priorityColors}
      />
    ),
    tasks: (
      <TaskBoard
        role={role}
        taskFilter={taskFilter}
        setTaskFilter={setTaskFilter}
        setTaskModalOpen={setTaskModalOpen}
        activeFilteredTasks={activeFilteredTasks}
        handleDeleteTask={handleDeleteTask}
        handleMoveTask={handleMoveTask}
      />
    ),
    ai: (
      <AIAssistant
        aiChat={aiChat}
        aiInput={aiInput}
        setAiInput={setAiInput}
        aiLoading={aiLoading}
        handleSendAiPrompt={handleSendAiPrompt}
      />
    ),
    learning: (
      <LearningHub
        role={role}
        courses={courses}
        assignments={assignments}
        handleCompleteModule={handleCompleteModule}
        handleSubmitAssignment={handleSubmitAssignment}
      />
    ),
    analytics: (
      <Analytics
        completedTasksCount={completedTasksCount}
        totalHoursLogged={totalHoursLogged}
        averageLmsProgress={averageLmsProgress}
        averageSkillScore={averageSkillScore}
        weeklyProgress={weeklyProgress}
        pieDataMapped={pieDataMapped}
        skills={skills}
      />
    ),
    team: (
      <TeamChat
        currentUser={currentUser}
        activeChannel={activeChannel}
        setActiveChannel={setActiveChannel}
        chatChannels={chatChannels}
        chatInput={chatInput}
        setChatInput={setChatInput}
        handleSendChatMessage={handleSendChatMessage}
        members={members}
      />
    ),
    certs: (
      <Certificates
        certificates={certificates}
        currentUser={currentUser}
        overallProgress={overallProgress}
        handleGenerateCertificate={handleGenerateCertificate}
        badges={badges}
      />
    ),
    admin: (
      <AdminPanel
        role={role}
        setUserModalOpen={setUserModalOpen}
        members={members}
      />
    )
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-app)', color: 'var(--text-primary)', fontFamily: "'Inter', sans-serif", position: 'relative', overflow: 'hidden' }}>
      <div className="ambient-glow glow-1"></div>
      <div className="ambient-glow glow-2"></div>

      <Sidebar active={activeView} setActive={setActiveView} role={role} onLogout={handleLogout} user={currentUser} />
      
      <div style={{ marginLeft: 230, flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative', zIndex: 10 }}>
        {/* Header bar */}
        <div style={{ 
          background: 'rgba(9, 13, 22, 0.45)', 
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border-color)', 
          padding: '0 28px', 
          height: 60, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          position: 'sticky', 
          top: 0, 
          zIndex: 50 
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.08em' }}>INTERNPORTAL</span>
            <ChevronRight size={13} style={{ color: 'var(--text-muted)' }} />
            <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', textTransform: 'capitalize' }}>
              {activeView === 'team' ? `Team Channel (#${activeChannel})` : activeView}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: 8, padding: '6px 12px', transition: 'var(--transition-smooth)' }}>
              <Search size={14} style={{ color: 'var(--text-muted)' }} />
              <input value={searchVal} onChange={e => setSearchVal(e.target.value)} placeholder='Search modules...' style={{ background: 'transparent', border: 'none', outline: 'none', fontSize: 13, color: 'var(--text-primary)', width: 160 }} />
            </div>

            <div style={{ position: 'relative' }}>
              <button 
                onClick={() => setNotifOpen(!notifOpen)} 
                style={{ 
                  width: 36, 
                  height: 36, 
                  borderRadius: 8, 
                  border: '1px solid var(--border-color)', 
                  background: 'rgba(255,255,255,0.03)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  cursor: 'pointer', 
                  position: 'relative',
                  transition: 'var(--transition-smooth)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--border-color-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
              >
                <Bell size={16} style={{ color: 'var(--text-secondary)' }} />
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--danger)', position: 'absolute', top: 8, right: 8, border: '1.5px solid var(--bg-app)' }} />
              </button>
              {notifOpen && (
                <div style={{ 
                  position: 'absolute', 
                  right: 0, 
                  top: 44, 
                  background: 'var(--bg-card)', 
                  border: '1px solid var(--border-color)', 
                  borderRadius: 14, 
                  padding: 16, 
                  width: 300, 
                  boxShadow: 'var(--glass-shadow)', 
                  backdropFilter: 'blur(20px)',
                  zIndex: 200 
                }}>
                  <h4 style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: 6 }}>Portal Notifications</h4>
                  {announcements.map(a => (
                    <div key={a.id} style={{ padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.03)', fontSize: 13, color: 'var(--text-secondary)' }}>
                      <p style={{ margin: '0 0 4px', fontWeight: 600, color: 'var(--text-primary)' }}>{a.title}</p>
                      <p style={{ margin: 0, fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>{a.type} · {a.time}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: 'white', boxShadow: '0 0 8px var(--primary-glow)' }}>
              {currentUser.avatarInitials}
            </div>
          </div>
        </div>

        {/* View content */}
        <div style={{ flex: 1, padding: '24px 28px', overflowY: 'auto' }}>
          {views[activeView] || <div style={{ padding: 20 }}>View not found</div>}
        </div>
      </div>

      {/* Log Update Modal */}
      {logModalOpen && (
        <div style={modalOverlayStyle}>
          <form onSubmit={handleLogSubmit} style={modalContentStyle} className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: 10 }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>Log Daily Work Activity</h3>
              <button type="button" onClick={() => setLogModalOpen(false)} style={{ background: 'none', border: 'none', fontSize: 18, color: 'var(--text-muted)', cursor: 'pointer' }}>×</button>
            </div>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
              Hours Worked Today
              <input value={logHours} onChange={e => setLogHours(e.target.value)} type="number" required className="modern-input" placeholder="e.g. 8" />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
              Tasks Completed Today
              <input value={logTasks} onChange={e => setLogTasks(e.target.value)} type="number" required className="modern-input" placeholder="e.g. 2" />
            </label>
            <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: 10 }}>
              Submit Update
            </button>
          </form>
        </div>
      )}

      {/* New Task Modal */}
      {taskModalOpen && (
        <div style={modalOverlayStyle}>
          <form onSubmit={handleCreateTask} style={modalContentStyle} className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: 10 }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>Create Development Task</h3>
              <button type="button" onClick={() => setTaskModalOpen(false)} style={{ background: 'none', border: 'none', fontSize: 18, color: 'var(--text-muted)', cursor: 'pointer' }}>×</button>
            </div>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
              Task Title
              <input value={newTask.title} onChange={e => setNewTask({ ...newTask, title: e.target.value })} required className="modern-input" placeholder="e.g. Set up PostgreSQL schema" />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
              Description
              <textarea value={newTask.description} onChange={e => setNewTask({ ...newTask, description: e.target.value })} className="modern-input" style={{ height: 60, resize: 'none' }} placeholder="Explain deliverables..." />
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
                Priority
                <select value={newTask.priority} onChange={e => setNewTask({ ...newTask, priority: e.target.value })} className="modern-input" style={{ background: '#0d1320' }}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
                Due Date
                <input value={newTask.dueDate} onChange={e => setNewTask({ ...newTask, dueDate: e.target.value })} type="date" className="modern-input" style={{ colorScheme: 'dark' }} />
              </label>
            </div>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
              Tags (comma separated)
              <input value={newTask.tags} onChange={e => setNewTask({ ...newTask, tags: e.target.value })} className="modern-input" placeholder="Backend, Node.js" />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
              Assignee
              <select value={newTask.assigneeName} onChange={e => setNewTask({ ...newTask, assigneeName: e.target.value })} className="modern-input" style={{ background: '#0d1320' }}>
                {members.filter(m => m.role === 'intern').map(m => (
                  <option key={m.id} value={m.name}>{m.name}</option>
                ))}
              </select>
            </label>
            <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: 6 }}>
              Create Task
            </button>
          </form>
        </div>
      )}

      {/* Add User Modal */}
      {userModalOpen && (
        <div style={modalOverlayStyle}>
          <form onSubmit={handleCreateUser} style={modalContentStyle} className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: 10 }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>Register New User</h3>
              <button type="button" onClick={() => setUserModalOpen(false)} style={{ background: 'none', border: 'none', fontSize: 18, color: 'var(--text-muted)', cursor: 'pointer' }}>×</button>
            </div>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
              Full Name
              <input value={newUser.name} onChange={e => setNewUser({ ...newUser, name: e.target.value })} required className="modern-input" placeholder="e.g. Priya Mishra" />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
              Email Address
              <input value={newUser.email} onChange={e => setNewUser({ ...newUser, email: e.target.value })} type="email" required className="modern-input" placeholder="e.g. priya@portal.com" />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
              Temporary Password
              <input value={newUser.password} onChange={e => setNewUser({ ...newUser, password: e.target.value })} type="password" required className="modern-input" placeholder="password123" />
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
                System Role
                <select value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })} className="modern-input" style={{ background: '#0d1320' }}>
                  <option value="intern">Intern</option>
                  <option value="mentor">Mentor</option>
                  <option value="admin">Administrator</option>
                </select>
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
                Department
                <input value={newUser.department} onChange={e => setNewUser({ ...newUser, department: e.target.value })} required className="modern-input" placeholder="e.g. QA, Backend" />
              </label>
            </div>
            <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: 10 }}>
              Create Account
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
