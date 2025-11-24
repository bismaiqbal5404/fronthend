const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Get stored token
export function getToken() {
  return localStorage.getItem('authToken');
}

// Set token
export function setToken(token: string) {
  localStorage.setItem('authToken', token);
}

// Remove token
export function removeToken() {
  localStorage.removeItem('authToken');
}

// Get stored user
export function getStoredUser() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

// Set user
export function setStoredUser(user: any) {
  localStorage.setItem('user', JSON.stringify(user));
}

// Remove user
export function removeStoredUser() {
  localStorage.removeItem('user');
}

// Generic API fetch function
async function apiFetch(endpoint: string, options: any = {}) {
  const headers: any = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'API error');
  }

  return response.json();
}

// Authentication APIs
export const authAPI = {
  login: (email: string, password: string) =>
    apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (fullname: string, email: string, phone: string, password: string) =>
    apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ fullname, email, phone, password }),
    }),
};

// Pets APIs
export const petsAPI = {
  getAll: (category?: string, search?: string) => {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.append('category', category);
    if (search) params.append('search', search);
    return apiFetch(`/pets${params.toString() ? '?' + params.toString() : ''}`);
  },

  getById: (id: number) => apiFetch(`/pets/${id}`),

  create: (petData: any) =>
    apiFetch('/pets', {
      method: 'POST',
      body: JSON.stringify(petData),
    }),

  update: (id: number, petData: any) =>
    apiFetch(`/pets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(petData),
    }),

  delete: (id: number) =>
    apiFetch(`/pets/${id}`, { method: 'DELETE' }),
};

// Shopping APIs
export const cartAPI = {
  getCart: () => apiFetch('/cart'),

  addToCart: (product_id: number, quantity: number = 1) =>
    apiFetch('/cart/add', {
      method: 'POST',
      body: JSON.stringify({ product_id, quantity }),
    }),

  removeFromCart: (product_id: number) =>
    apiFetch(`/cart/${product_id}`, { method: 'DELETE' }),
};

// Orders APIs
export const ordersAPI = {
  getOrders: () => apiFetch('/orders'),

  createOrder: (items: any, total: number, address: string, phone: string) =>
    apiFetch('/orders', {
      method: 'POST',
      body: JSON.stringify({ items, total, address, phone }),
    }),
};

// Services APIs
export const servicesAPI = {
  getAll: () => apiFetch('/services'),

  bookService: (service_id: number, date: string, notes: string) =>
    apiFetch('/services/book', {
      method: 'POST',
      body: JSON.stringify({ service_id, date, notes }),
    }),

  getBookings: () => apiFetch('/services/bookings'),
};

// Community APIs
export const communityAPI = {
  getPosts: () => apiFetch('/community/posts'),

  createPost: (title: string, content: string, image?: string) =>
    apiFetch('/community/posts', {
      method: 'POST',
      body: JSON.stringify({ title, content, image }),
    }),
};

export const userAPI = {
  getProfile: () => apiFetch('/user/profile'),
  
  getPurchaseHistory: () => apiFetch('/user/orders'),
  
  updateProfile: (userData: any) =>
    apiFetch('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    }),
};
