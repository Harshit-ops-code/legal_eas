export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  state?: string;
  occupation?: string;
  interests?: string[];
  createdAt: string;
  avatar?: string;
}
