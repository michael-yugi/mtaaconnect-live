const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('mtaaconnect_token');
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const profileApi = {
  getProfile: () => request('/users/me'),
  updateProfile: (updates) =>
    request('/users/me', { method: 'PUT', body: JSON.stringify(updates) }),
};
export const commentApi = {
  // GET /posts/:postId/comments
  getComments: (postId) => request(`/posts/${postId}/comments`),
  // POST /posts/:postId/comments
  createComment: (postId, text) =>
    request(`/posts/${postId}/comments`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    }),
};