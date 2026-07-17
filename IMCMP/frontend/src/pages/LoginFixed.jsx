import { useEffect, useState } from 'react';
import { saveAuth } from '../auth';

const DEMO = {
  intern: { email: 'intern@portal.com', password: 'password123' },
  mentor: { email: 'mentor@portal.com', password: 'password123' },
  admin: { email: 'admin@portal.com', password: 'password123' },
};

export default function LoginFixed({ role, navigateToApp }) {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      const cred = DEMO[role];
      if (!cred) {
        setError('Unknown fixed login role');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: cred.email, password: cred.password }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data?.error || 'Login failed');
        }

        const auth = { token: data.token, user: data.user };
        saveAuth(auth);

        if (!cancelled) {
          navigateToApp?.(auth);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e?.message || 'Could not connect/login');
          setLoading(false);
        }
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, [role, navigateToApp]);

  // Simple loading UI while auto-logging in
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        background: '#090d16',
        fontFamily: "'Inter', system-ui, sans-serif",
        color: '#f8fafc',
      }}
    >
      <div style={{ width: '100%', maxWidth: 520 }}>
        <div
          style={{
            background: 'rgba(18, 25, 41, 0.75)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: 20,
            border: '1px solid rgba(255,255,255,0.08)',
            padding: 28,
            boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: 'linear-gradient(135deg, #4f46e5, #8b5cf6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 24px rgba(99, 102, 241, 0.4)',
                fontSize: 24,
              }}
            >
              🔐
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900 }}>Signing in as {role}</div>
              <div style={{ marginTop: 6, fontSize: 13, color: '#94a3b8' }}>
                Using fixed credentials (from backend seed)
              </div>
            </div>
          </div>

          {loading && (
            <div style={{ marginTop: 18, color: '#94a3b8', fontWeight: 700 }}>Please wait…</div>
          )}

          {!!error && (
            <div
              style={{
                marginTop: 18,
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                borderRadius: 10,
                padding: '10px 14px',
                color: '#ef4444',
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              {error}
            </div>
          )}

          {!loading && !error && (
            <div style={{ marginTop: 18, color: '#94a3b8', fontWeight: 700 }}>
              Redirecting…
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

