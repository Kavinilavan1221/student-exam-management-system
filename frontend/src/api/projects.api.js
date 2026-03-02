import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Attach token from localStorage on each request if present
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getProjects = () => apiClient.get('/projects');

export const getProjectById = (id) => apiClient.get(`/projects/${id}`);

export const createProject = (data) => apiClient.post('/projects', data);

export const updateProject = (id, data) => apiClient.put(`/projects/${id}`, data);

export const deleteProject = (id) => apiClient.delete(`/projects/${id}`);
