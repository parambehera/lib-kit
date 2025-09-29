// Shared types and interfaces
export interface User {
  id: string;
  email: string;
  password?: string;
  [key: string]: any;
}

export interface TokenPayload {
  userId: string;
  [key: string]: any;
}
