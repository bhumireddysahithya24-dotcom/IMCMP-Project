export function loadAuth() {
  try {
    const raw = localStorage.getItem('imcmp_auth');
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveAuth(auth) {
  localStorage.setItem('imcmp_auth', JSON.stringify(auth));
}

export function clearAuth() {
  localStorage.removeItem('imcmp_auth');
}

