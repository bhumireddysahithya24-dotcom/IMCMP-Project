import { useState } from 'react';
import { saveAuth } from '../auth';

export default function Login({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [department, setDepartment] = useState('General');
  const [role, setRole] = useState('intern');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password.trim() || (mode === 'register' && !name.trim())) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/auth/${mode === 'login' ? 'login' : 'register'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: mode === 'register' ? name : undefined,
          email,
          password,
          role: mode === 'register' ? role : undefined,
          department: mode === 'register' ? department : undefined,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || 'Authentication failed. Check your credentials.');
        return;
      }

      const auth = { token: data.token, user: data.user };
      saveAuth(auth);
      onLogin(auth);
    } catch (err) {
      setError('Could not connect to backend. Make sure the backend server is running on port 3000.');
    } finally {
      setLoading(false);
    }
  }

  function quickLogin(demoEmail, demoPassword) {
    setMode('login');
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      background: '#090d16',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: "'Inter', system-ui, sans-serif"
    }}>
      {/* Ambient glows */}
      <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: '#4f46e5', top: -150, right: -150, filter: 'blur(140px)', opacity: 0.12, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: 450, height: 450, borderRadius: '50%', background: '#8b5cf6', bottom: -180, left: -120, filter: 'blur(130px)', opacity: 0.10, pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 460, position: 'relative', zIndex: 10 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: 'linear-gradient(135deg, #4f46e5, #8b5cf6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
            boxShadow: '0 0 24px rgba(99, 102, 241, 0.4)',
            fontSize: 24
          }}>💼</div>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: '#f8fafc', letterSpacing: '-0.03em' }}>InternPortal</h1>
          <p style={{ margin: '8px 0 0', color: '#64748b', fontSize: 13 }}>
            Internship Management & Collaboration Platform
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: 'rgba(18, 25, 41, 0.75)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: 20,
          border: '1px solid rgba(255,255,255,0.08)',
          padding: 32,
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
        }}>
          {/* Tab switcher */}
          <div style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,0.03)', padding: 4, borderRadius: 10, marginBottom: 24 }}>
            {['login', 'register'].map(m => (
              <button
                key={m}
                type="button"
                onClick={() => { setMode(m); setError(''); }}
                style={{
                  flex: 1,
                  padding: '10px 14px',
                  borderRadius: 8,
                  border: 'none',
                  background: mode === m ? 'linear-gradient(135deg, #4f46e5, #8b5cf6)' : 'transparent',
                  color: mode === m ? 'white' : '#94a3b8',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: 13,
                  textTransform: 'capitalize',
                  transition: 'all 0.2s ease',
                  boxShadow: mode === m ? '0 4px 12px rgba(99, 102, 241, 0.3)' : 'none'
                }}
              >
                {m === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {mode === 'register' && (
              <>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, fontWeight: 700, color: '#94a3b8', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  Full Name
                  <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. Arjun Ghosh"
                    style={{
                      background: 'rgba(15, 22, 36, 0.6)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: 10,
                      color: '#f8fafc',
                      padding: '11px 14px',
                      fontSize: 14,
                      outline: 'none',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={e => e.target.style.borderColor = '#4f46e5'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, fontWeight: 700, color: '#94a3b8', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    Role
                    <select
                      value={role}
                      onChange={e => setRole(e.target.value)}
                      style={{
                        background: 'rgba(15, 22, 36, 0.6)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 10,
                        color: '#f8fafc',
                        padding: '11px 14px',
                        fontSize: 13,
                        outline: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="intern">Intern</option>
                      <option value="mentor">Mentor</option>
                      <option value="admin">Admin</option>
                    </select>
                  </label>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, fontWeight: 700, color: '#94a3b8', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    Department
                    <input
                      value={department}
                      onChange={e => setDepartment(e.target.value)}
                      placeholder="e.g. Backend"
                      style={{
                        background: 'rgba(15, 22, 36, 0.6)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 10,
                        color: '#f8fafc',
                        padding: '11px 14px',
                        fontSize: 13,
                        outline: 'none',
                        transition: 'border-color 0.2s'
                      }}
                      onFocus={e => e.target.style.borderColor = '#4f46e5'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                    />
                  </label>
                </div>
              </>
            )}

            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, fontWeight: 700, color: '#94a3b8', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Email Address
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                type="email"
                placeholder="e.g. intern@portal.com"
                required
                style={{
                  background: 'rgba(15, 22, 36, 0.6)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 10,
                  color: '#f8fafc',
                  padding: '11px 14px',
                  fontSize: 14,
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
                onFocus={e => e.target.style.borderColor = '#4f46e5'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
              />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, fontWeight: 700, color: '#94a3b8', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Password
              <input
                value={password}
                onChange={e => setPassword(e.target.value)}
                type="password"
                placeholder="password123"
                required
                style={{
                  background: 'rgba(15, 22, 36, 0.6)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 10,
                  color: '#f8fafc',
                  padding: '11px 14px',
                  fontSize: 14,
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
                onFocus={e => e.target.style.borderColor = '#4f46e5'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
              />
            </label>

            {error && (
              <div style={{
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                borderRadius: 10,
                padding: '10px 14px',
                color: '#ef4444',
                fontSize: 13,
                fontWeight: 600
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: 4,
                width: '100%',
                padding: '13px 14px',
                borderRadius: 10,
                border: 'none',
                background: loading ? 'rgba(99, 102, 241, 0.5)' : 'linear-gradient(135deg, #4f46e5, #8b5cf6)',
                color: 'white',
                fontWeight: 800,
                fontSize: 14,
                cursor: loading ? 'not-allowed' : 'pointer',
                boxShadow: loading ? 'none' : '0 4px 15px rgba(99, 102, 241, 0.4)',
                transition: 'all 0.2s ease'
              }}
            >
              {loading ? '⏳ Please wait…' : mode === 'login' ? '🚀 Sign In' : '✨ Create Account'}
            </button>
          </form>
        </div>

        {/* Demo credentials */}
        {mode === 'login' && (
          <div style={{
            marginTop: 16,
            background: 'rgba(18, 25, 41, 0.65)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 14,
            padding: 18,
            boxShadow: '0 4px 16px rgba(0,0,0,0.3)'
          }}>
            <p style={{ margin: '0 0 12px', fontSize: 11, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              🔑 Demo Credentials (password: password123)
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                { label: 'Intern', email: 'intern@portal.com', color: '#10b981' },
                { label: 'Mentor', email: 'mentor@portal.com', color: '#6366f1' },
                { label: 'Admin', email: 'admin@portal.com', color: '#f59e0b' }
              ].map(cred => (
                <button
                  key={cred.label}
                  onClick={() => quickLogin(cred.email, 'password123')}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: 8,
                    border: `1px solid ${cred.color}30`,
                    background: `${cred.color}10`,
                    color: cred.color,
                    cursor: 'pointer',
                    fontSize: 12,
                    fontWeight: 700,
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = `${cred.color}20`}
                  onMouseLeave={e => e.currentTarget.style.background = `${cred.color}10`}
                >
                  {cred.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
