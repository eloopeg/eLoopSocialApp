export interface PostCardI {
  _id: string;
  body?: string;
  image?: string;
  privacy: string;
  user: User;
  sharedPost?: SharedPost;
  likes: string[];
  createdAt: string;
  commentsCount: number;
  topComment?: TopComment;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
  bookmarked: boolean;
  sharedPostUnavailable?: boolean;
}
export interface User {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

export interface User2 {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

export interface Comment {
  _id: string;
  content: string;
  commentCreator: User;
  post: string;
  parentComment: string | null;
  likes: string[];
  createdAt: string;
}
export interface SharedPost {
  _id: string;
  body?: string;
  image?: string;
  privacy: string;
  user: User;
  sharedPost: SharedPost;
  likes: string[];
  createdAt: string;
  commentsCount: number;
  topComment?: TopComment;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
}
export interface TopComment {
  _id: string;
  content: string;
  commentCreator: CommentCreator;
  post: string;
  parentComment: ParentComment | null;
  likes: string[];
  createdAt: string;
}
export interface CommentCreator {
  _id: string;
  name: string;
  username: string;
  photo: string;
  content: string;
}
export interface ParentComment {
  _id: string;
  content: string;
  commentCreator: CommentCreator;
  post: string;
  parentComment: ParentComment;
  likes: string[];
  createdAt: string;
}