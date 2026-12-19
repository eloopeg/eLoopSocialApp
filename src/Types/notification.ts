import type { User } from "./postCard";

export const NOTIFICATIONS_UPDATED_EVENT = "eloop:notifications-updated";

export type NotificationType = "follow" | "like" | "comment";

export interface NotificationI {
  _id: string;
  recipientId: string;
  actor: User;
  type: NotificationType;
  postId?: string;
  content?: string;
  isRead: boolean;
  createdAt: string;
}
