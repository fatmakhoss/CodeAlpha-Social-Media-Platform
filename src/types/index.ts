export interface User {
  _id: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  followers: string[] | User[];
  following: string[] | User[];
  createdAt?: string;
}

export interface Comment {
  _id: string;
  user: User;
  text: string;
  createdAt: string;
}

export interface Post {
  _id: string;
  user: User;
  content: string;
  image: string;
  likes: string[] | User[];
  comments: Comment[];
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
