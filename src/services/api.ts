import axios from 'axios';

const API_URL = import.meta.env.DEV ? '/api' : 'http://localhost:5173/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data: { username: string; email: string; password: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  getMe: () => api.get('/auth/me')
};

export const userAPI = {
  getAll: () => api.get('/users'),
  getProfile: (id: string) => api.get(`/users/${id}`),
  updateProfile: (data: { bio?: string; avatar?: string }) =>
    api.put('/users/profile', data),
  follow: (id: string) => api.post(`/users/${id}/follow`),
  unfollow: (id: string) => api.post(`/users/${id}/unfollow`),
  getFollowers: (id: string) => api.get(`/users/${id}/followers`),
  getFollowing: (id: string) => api.get(`/users/${id}/following`)
};

export const postAPI = {
  create: (data: { content: string; image?: string }) => api.post('/posts', data),
  getFeed: () => api.get('/posts/feed'),
  getAll: () => api.get('/posts'),
  getUserPosts: (id: string) => api.get(`/posts/user/${id}`),
  getById: (id: string) => api.get(`/posts/${id}`),
  update: (id: string, data: { content: string; image?: string }) =>
    api.put(`/posts/${id}`, data),
  delete: (id: string) => api.delete(`/posts/${id}`),
  like: (id: string) => api.post(`/posts/${id}/like`),
  comment: (id: string, text: string) => api.post(`/posts/${id}/comments`, { text }),
  deleteComment: (postId: string, commentId: string) =>
    api.delete(`/posts/${postId}/comments/${commentId}`)
};

export default api;
