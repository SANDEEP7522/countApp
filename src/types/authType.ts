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
  password_confirmation: string;
}

export interface SigninRequest {
  email: string;
  password: string;
}

export interface ForgetPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  resetToken: string;
  password: string;
  password_confirmation: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface ErrorResponse {
  success: false;
  message: string;
  error?: Array<{
    field: string;
    message: string;
  }>;
}

export interface Jap {
  id: String;
  name: String;
  description?: String;
  count: number;
  goal?: number;
  isActive: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}
