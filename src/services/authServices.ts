import api from './api';


export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  provider: string;
  createdAt: string;
  updatedAt: string;
}

export interface SignupRequest {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface SigninRequest {
  email: string;
  password: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  resetToken: string;
  newPassword: string;
  confirmPassword: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}

// src/types/jap.types.ts
export interface Jap {
  id: string;
  name: string;
  description?: string;
  count: number;
  goal?: number;
  isActive: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export const authService = {
  signup: async (data: SignupRequest): Promise<AuthResponse> => {
    const response = await api.post('/auth?action=signup', data);
    return response.data;
  },

  signin: async (data: SigninRequest): Promise<AuthResponse> => {
    const response = await api.post('/auth/signin', data);
    return response.data;
  },

  forgotPassword: async (data: ForgotPasswordRequest) => {
    const response = await api.post('/auth?action=forgot-password', data);
    return response.data;
  },

  getProfile: async (): Promise<User> => {
    const response = await api.get('/auth?action=profile');
    return response.data.data;
  },

  logout: async () => {
    const response = await api.post('/auth?action=logout');
    return response.data;
  },
};