/**
 * API Service for Madaar Solutions Ticketing System
 */

import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling and token refresh
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // If unauthorized and we haven't tried refreshing yet
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            const refreshToken = localStorage.getItem('refresh_token');
            if (refreshToken) {
                try {
                    const response = await axios.post(`${API_BASE_URL}/auth/refresh/`, {
                        refresh: refreshToken,
                    });

                    const { access } = response.data;
                    localStorage.setItem('access_token', access);

                    originalRequest.headers.Authorization = `Bearer ${access}`;
                    return api(originalRequest);
                } catch (refreshError) {
                    // Refresh failed, clear tokens and redirect to login
                    localStorage.removeItem('access_token');
                    localStorage.removeItem('refresh_token');
                    localStorage.removeItem('user');
                    window.location.href = '/login';
                    return Promise.reject(refreshError);
                }
            } else {
                // No refresh token, redirect to login
                localStorage.removeItem('access_token');
                localStorage.removeItem('user');
                window.location.href = '/login';
            }
        }

        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    login: async (username, password) => {
        const response = await api.post('/auth/login/', { username, password });
        return response.data;
    },

    logout: async () => {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
            await api.post('/auth/logout/', { refresh: refreshToken });
        }
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
    },

    getProfile: async () => {
        const response = await api.get('/auth/profile/');
        return response.data;
    },

    updateProfile: async (data) => {
        const response = await api.patch('/auth/profile/', data);
        return response.data;
    },

    changePassword: async (oldPassword, newPassword, newPasswordConfirm) => {
        const response = await api.post('/auth/change-password/', {
            old_password: oldPassword,
            new_password: newPassword,
            new_password_confirm: newPasswordConfirm,
        });
        return response.data;
    },

    getDashboardStats: async () => {
        const response = await api.get('/auth/dashboard/stats/');
        return response.data;
    },
};

// Tickets API
export const ticketsAPI = {
    getTickets: async (params = {}) => {
        const response = await api.get('/tickets/', { params });
        return response.data;
    },

    getTicket: async (id) => {
        const response = await api.get(`/tickets/${id}/`);
        return response.data;
    },

    createTicket: async (formData) => {
        const response = await api.post('/tickets/', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    updateTicketStatus: async (id, status, notes = '') => {
        const response = await api.patch(`/tickets/${id}/status/`, { status, notes });
        return response.data;
    },

    updateTicket: async (id, data) => {
        const response = await api.patch(`/tickets/${id}/update/`, data);
        return response.data;
    },

    deleteTicket: async (id) => {
        const response = await api.delete(`/tickets/${id}/delete/`);
        return response.data;
    },

    getComments: async (ticketId) => {
        const response = await api.get(`/tickets/${ticketId}/comments/`);
        return response.data;
    },

    addComment: async (ticketId, content, isInternal = false) => {
        const response = await api.post(`/tickets/${ticketId}/comments/`, {
            content,
            is_internal: isInternal,
        });
        return response.data;
    },
};

// Users API (Admin only)
export const usersAPI = {
    getUsers: async () => {
        const response = await api.get('/auth/users/');
        return response.data;
    },

    createUser: async (userData) => {
        const response = await api.post('/auth/users/create/', userData);
        return response.data;
    },

    getUser: async (id) => {
        const response = await api.get(`/auth/users/${id}/`);
        return response.data;
    },

    updateUser: async (id, userData) => {
        const response = await api.patch(`/auth/users/${id}/`, userData);
        return response.data;
    },

    deleteUser: async (id) => {
        const response = await api.delete(`/auth/users/${id}/`);
        return response.data;
    },
};

export default api;
