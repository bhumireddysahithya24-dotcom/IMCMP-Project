const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

function authHeaders(auth) {
  if (!auth?.token) return {};
  return { Authorization: `Bearer ${auth.token}` };
}

export async function apiGet(path, auth, opts = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      ...(authHeaders(auth)),
      ...(opts.headers || {}),
    },
    method: 'GET',
  });
  return res;
}

export async function apiPost(path, body, auth, opts = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      ...(authHeaders(auth)),
      ...(opts.headers || {}),
    },
    method: 'POST',
    body: JSON.stringify(body),
  });
  return res;
}

export async function apiPatch(path, body, auth, opts = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      ...(authHeaders(auth)),
      ...(opts.headers || {}),
    },
    method: 'PATCH',
    body: JSON.stringify(body),
  });
  return res;
}

export async function apiDelete(path, auth, opts = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      ...(authHeaders(auth)),
      ...(opts.headers || {}),
    },
    method: 'DELETE',
  });
  return res;
}
