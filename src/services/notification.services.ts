import {
  getLocalNotifications,
  getLocalUnreadNotificationCount,
  markAllLocalNotificationsAsRead,
  markLocalNotificationAsRead,
} from "./localStore";

export function getNotifications(unread: boolean, page: number, limit: number) {
  return getLocalNotifications(unread, page, limit);
}

export function getUnreadNotificationCount(userId: string) {
  return getLocalUnreadNotificationCount(userId);
}

export function markNotificationAsRead(notificationId: string) {
  markLocalNotificationAsRead(notificationId);
}

export function markAllNotificationsAsRead() {
  markAllLocalNotificationsAsRead();
}
