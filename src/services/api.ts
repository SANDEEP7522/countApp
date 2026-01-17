import axios, { AxiosError, AxiosInstance } from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { useAuthStore } from '../store/authStore';

// Axios instance can be created and exported
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// here interceptors can be added the token to the header

api.interceptors.response.use(
  config => {
    const token = useAuthStore.getStore().token;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  response => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      await useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  },
);

export default api;



// // src/services/authService.ts
// import api from './api';
// import {
//   SignupRequest,
//   SigninRequest,
//   ForgotPasswordRequest,
//   AuthResponse,
//   User,
// } from '../types/auth.types';

// export const authService = {
//   signup: async (data: SignupRequest): Promise<AuthResponse> => {
//     const response = await api.post('/auth?action=signup', data);
//     return response.data;
//   },

//   signin: async (data: SigninRequest): Promise<AuthResponse> => {
//     const response = await api.post('/auth?action=signin', data);
//     return response.data;
//   },

//   forgotPassword: async (data: ForgotPasswordRequest) => {
//     const response = await api.post('/auth?action=forgot-password', data);
//     return response.data;
//   },

//   getProfile: async (): Promise<User> => {
//     const response = await api.get('/auth?action=profile');
//     return response.data.data;
//   },

//   logout: async () => {
//     const response = await api.post('/auth?action=logout');
//     return response.data;
//   },
// };