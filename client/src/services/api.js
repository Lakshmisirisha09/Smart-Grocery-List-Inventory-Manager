import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000/api' });

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authService = {
  login:    (data) => api.post('/auth/login',    data),
  register: (data) => api.post('/auth/register', data),
};

export const groceryService = {
  getAll:         (params) => api.get('/grocery',                  { params }),
  getOne:         (id)     => api.get(`/grocery/${id}`),
  create:         (data)   => api.post('/grocery',                 data),
  update:         (id, d)  => api.put(`/grocery/${id}`,            d),
  delete:         (id)     => api.delete(`/grocery/${id}`),
  updateQuantity: (id, d)  => api.patch(`/grocery/${id}/quantity`, d),
  getLowStock:    ()       => api.get('/grocery/alerts/lowstock'),
  getExpiringSoon:()       => api.get('/grocery/alerts/expiring'),
};

export const dashboardService = {
  getSummary: () => api.get('/dashboard/summary'),
};

export default api;
