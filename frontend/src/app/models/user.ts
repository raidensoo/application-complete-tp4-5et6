export interface User {
  id: string;
  name: string;
  email: string;
  title: string;
  password?: string;
  createdAt?: string;
  updatedAt?: string;
}
export interface LoginResponse {
  token: string;
  user: User;
}
