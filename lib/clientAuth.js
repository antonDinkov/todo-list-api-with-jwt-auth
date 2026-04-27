export function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('todo_token');
}

export function setToken(token) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('todo_token', token);
}

export function clearToken() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('todo_token');
}

export function authHeaders() {
  const t = getToken();
  return t ? { Authorization: `Bearer ${t}` } : {};
}
