const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Get auth token from localStorage
const getAuthToken = () => {
  const user = localStorage.getItem('timetable_admin_user');
  if (user) {
    const userData = JSON.parse(user);
    return userData.token;
  }
  return null;
};

// Common fetch wrapper
const apiCall = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
};

// Auth API
export const authAPI = {
  login: async (username, password) => {
    const response = await apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    return response;
  },
};

// Faculty API
export const facultyAPI = {
  getAll: async () => {
    const response = await apiCall('/faculties');
    return response.data;
  },
  create: async (faculty) => {
    const response = await apiCall('/faculties', {
      method: 'POST',
      body: JSON.stringify(faculty),
    });
    return response.data;
  },
  update: async (id, updates) => {
    const response = await apiCall(`/faculties/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return response.data;
  },
  delete: async (id) => {
    const response = await apiCall(`/faculties/${id}`, {
      method: 'DELETE',
    });
    return response;
  },
  deleteAll: async () => {
    const response = await apiCall('/faculties', { method: 'DELETE' });
    return response;
  },
};

// Subject API
export const subjectAPI = {
  getAll: async () => {
    const response = await apiCall('/subjects');
    return response.data;
  },
  create: async (subject) => {
    const response = await apiCall('/subjects', {
      method: 'POST',
      body: JSON.stringify(subject),
    });
    return response.data;
  },
  update: async (id, updates) => {
    const response = await apiCall(`/subjects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return response.data;
  },
  delete: async (id) => {
    const response = await apiCall(`/subjects/${id}`, {
      method: 'DELETE',
    });
    return response;
  },
  deleteAll: async () => {
    const response = await apiCall('/subjects', { method: 'DELETE' });
    return response;
  },
};

// Branch API
export const branchAPI = {
  getAll: async () => {
    const response = await apiCall('/branches');
    return response.data;
  },
  create: async (branch) => {
    const response = await apiCall('/branches', {
      method: 'POST',
      body: JSON.stringify(branch),
    });
    return response.data;
  },
  update: async (id, updates) => {
    const response = await apiCall(`/branches/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return response.data;
  },
  delete: async (id) => {
    const response = await apiCall(`/branches/${id}`, {
      method: 'DELETE',
    });
    return response;
  },
  deleteAll: async () => {
    const response = await apiCall('/branches', { method: 'DELETE' });
    return response;
  },
};

// Timetable API
export const timetableAPI = {
  getAll: async () => {
    const response = await apiCall('/timetable');
    return response.data;
  },
  search: async (params) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await apiCall(`/timetable/search?${queryString}`);
    return response.data;
  },
  create: async (entry) => {
    const response = await apiCall('/timetable', {
      method: 'POST',
      body: JSON.stringify(entry),
    });
    return response.data;
  },
  update: async (id, updates) => {
    const response = await apiCall(`/timetable/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return response.data;
  },
  delete: async (id) => {
    const response = await apiCall(`/timetable/${id}`, {
      method: 'DELETE',
    });
    return response;
  },
  deleteAll: async () => {
    const response = await apiCall('/timetable', { method: 'DELETE' });
    return response;
  },
};

