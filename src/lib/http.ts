import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { decodeJWT } from './decode-jwt';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const http = axios.create({
    baseURL: API_URL,
    timeout: 30000,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

function logout() {
    if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('menu');
        document.cookie = 'authenticated=; Max-Age=0; path=/;';
        document.cookie = 'refresh_token=; Max-Age=0; path=/;';

        window.location.href = '/login';
    }
}

http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    console.log('Requesting:', (config.baseURL || '') + (config.url || ''));

    if (typeof window === 'undefined') {
        return config;
    }

    const token = localStorage.getItem('token');
    if (!token) {
        return config;
    }

    const decoded = decodeJWT(token);
    if (!decoded) {
        logout();
        return Promise.reject(new Error('Invalid token'));
    }

    config.headers.Authorization = `Bearer ${token}`;

    return config;
});

http.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        if (error.response?.status === 401) {
            logout();
        }

        if (error.response && error.response.status >= 500) {
            console.warn('Server error:', error.config?.url, error.response.status);
        }

        return Promise.reject(error);
    },
);
