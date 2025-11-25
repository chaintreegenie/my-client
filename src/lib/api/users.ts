// src/lib/api/users.ts
import { apiRequest } from './client';
import type { User } from '@/lib/types/user';

// 백엔드 응답 형식: { success: boolean, data: ... }
type ApiResponse<T> = {
  success: boolean;
  data: T;
};

export async function fetchUsers(): Promise<User[]> {
  const json = await apiRequest<ApiResponse<User[]>>('/api/users');
  return json.data;
}

export async function createUser(name: string, email: string): Promise<User> {
  const json = await apiRequest<ApiResponse<User>>('/api/users', {
    method: 'POST',
    body: { name, email },
  });
  return json.data;
}
