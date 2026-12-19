import type { loginSchemaType, registerSchemaType } from "../Lib/schema/auth.schema";
import type { MyProfileI } from "../Types/myProfile";
import type { PostCardI, User } from "../Types/postCard";
import type { PostCommentI } from "../Types/postComments";
import type { NotificationI, NotificationType } from "../Types/notification";
import { NOTIFICATIONS_UPDATED_EVENT } from "../Types/notification";

const USERS_KEY = "eloop.users";
const POSTS_KEY = "eloop.posts";
const COMMENTS_KEY = "eloop.comments";
const NOTIFICATIONS_KEY = "eloop.notifications";
const CURRENT_USER_KEY = "eloop.currentUser";
const FEED_SEED_KEY = "eloop.feedSeeded";

type StoredUser = MyProfileI & { passwordHash: string };
type LocalComment = PostCommentI;

function read<T>(key: string, fallback: T): T {
  const value = localStorage.getItem(key);
  return value ? (JSON.parse(value) as T) : fallback;
}

function write<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

function initialsAvatar(name: string) {
  const initials = name
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="100%" height="100%" fill="#e11d48"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="Arial" font-size="58" font-weight="700">${initials}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function currentUserId() {
  const id = localStorage.getItem(CURRENT_USER_KEY);
  if (!id) throw new Error("Please sign in to continue.");
  return id;
}

function getUser(id: string) {
  return read<StoredUser[]>(USERS_KEY, []).find((user) => user._id === id);
}

function toPublicUser(user: MyProfileI): User {
  return {
    _id: user._id,
    name: user.name,
    username: user.username,
    photo: user.photo,
  };
}

async function hashPassword(password: string) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

async function imageData(image: File | null) {
  if (!image) return undefined;
  if (!image.type.startsWith("image/")) {
    throw new Error("Please choose an image file.");
  }
  if (image.size > 1_500_000) {
    throw new Error("Images must be smaller than 1.5 MB for local storage.");
  }
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Could not read the selected image."));
    };
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.readAsDataURL(image);
  });
}

function sortNewest<T extends { createdAt: string }>(items: T[]) {
  return [...items].sort(
    (first, second) =>
      new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime(),
  );
}

function addLocalNotification(
  recipientId: string,
  actor: User,
  type: NotificationType,
  postId?: string,
  content?: string,
) {
  if (recipientId === actor._id) return;
  const notification: NotificationI = {
    _id: crypto.randomUUID(),
    recipientId,
    actor,
    type,
    postId,
    content,
    isRead: false,
    createdAt: new Date().toISOString(),
  };
  write(NOTIFICATIONS_KEY, [
    notification,
    ...read<NotificationI[]>(NOTIFICATIONS_KEY, []),
  ]);
  window.dispatchEvent(new Event(NOTIFICATIONS_UPDATED_EVENT));
}

export function getLocalNotifications(unread: boolean, page: number, limit: number) {
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1) {
    throw new Error("Notification page and limit must be positive whole numbers.");
  }
  const recipientId = currentUserId();
  const allNotifications = sortNewest(
    read<NotificationI[]>(NOTIFICATIONS_KEY, []).filter(
      (notification) => notification.recipientId === recipientId,
    ),
  );
  const filteredNotifications = unread
    ? allNotifications.filter((notification) => !notification.isRead)
    : allNotifications;
  const start = (page - 1) * limit;

  return {
    notifications: filteredNotifications.slice(start, start + limit),
    total: filteredNotifications.length,
    unreadCount: allNotifications.filter((notification) => !notification.isRead).length,
  };
}

export function getLocalUnreadNotificationCount(userId: string) {
  return read<NotificationI[]>(NOTIFICATIONS_KEY, []).filter(
    (notification) => notification.recipientId === userId && !notification.isRead,
  ).length;
}

export function markLocalNotificationAsRead(notificationId: string) {
  const recipientId = currentUserId();
  const notifications = read<NotificationI[]>(NOTIFICATIONS_KEY, []);
  const notification = notifications.find(
    (item) => item._id === notificationId && item.recipientId === recipientId,
  );
  if (!notification) throw new Error("This notification could not be found.");
  if (notification.isRead) return;
  notification.isRead = true;
  write(NOTIFICATIONS_KEY, notifications);
  window.dispatchEvent(new Event(NOTIFICATIONS_UPDATED_EVENT));
}

export function markAllLocalNotificationsAsRead() {
  const recipientId = currentUserId();
  const notifications = read<NotificationI[]>(NOTIFICATIONS_KEY, []);
  let changed = false;
  for (const notification of notifications) {
    if (notification.recipientId === recipientId && !notification.isRead) {
      notification.isRead = true;
      changed = true;
    }
  }
  if (!changed) return;
  write(NOTIFICATIONS_KEY, notifications);
  window.dispatchEvent(new Event(NOTIFICATIONS_UPDATED_EVENT));
}

export async function registerLocalUser(form: registerSchemaType) {
  if (form.password !== form.rePassword) {
    throw new Error("Passwords do not match.");
  }
  const users = read<StoredUser[]>(USERS_KEY, []);
  if (users.some((user) => user.email.toLowerCase() === form.email.toLowerCase())) {
    throw new Error("An account with this email already exists.");
  }
  if (users.some((user) => user.username.toLowerCase() === form.username.toLowerCase())) {
    throw new Error("This username is already taken.");
  }

  const id = crypto.randomUUID();
  const user: StoredUser = {
    _id: id,
    id,
    name: form.name,
    username: form.username,
    email: form.email.toLowerCase(),
    gender: form.gender,
    dateOfBirth: form.dateOfBirth,
    photo: initialsAvatar(form.name),
    cover: "",
    bookmarks: [],
    followers: [],
    following: [],
    createdAt: new Date().toISOString(),
    followersCount: 0,
    followingCount: 0,
    passwordHash: await hashPassword(form.password),
  };
  write(USERS_KEY, [...users, user]);
  return user;
}

export async function loginLocalUser(form: loginSchemaType) {
  const user = read<StoredUser[]>(USERS_KEY, []).find(
    (candidate) => candidate.email === form.email.toLowerCase(),
  );
  if (!user || user.passwordHash !== (await hashPassword(form.password))) {
    throw new Error("Incorrect email or password.");
  }
  localStorage.setItem(CURRENT_USER_KEY, user._id);
  return user;
}

export async function changeLocalPassword(currentPassword: string, newPassword: string) {
  const userId = currentUserId();
  const users = read<StoredUser[]>(USERS_KEY, []);
  const user = users.find((candidate) => candidate._id === userId);
  if (!user) throw new Error("Your local account could not be found. Please sign in again.");
  if (user.passwordHash !== (await hashPassword(currentPassword))) {
    throw new Error("Your current password is incorrect.");
  }
  const newPasswordHash = await hashPassword(newPassword);
  if (newPasswordHash === user.passwordHash) {
    throw new Error("Choose a password different from your current one.");
  }
  user.passwordHash = newPasswordHash;
  write(USERS_KEY, users);
}

export function logoutLocalUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

export function getLocalProfile() {
  const user = getUser(currentUserId());
  if (!user) throw new Error("Your local account could not be found. Please sign in again.");
  const profile = { ...user };
  Reflect.deleteProperty(profile, "passwordHash");
  return profile;
}

export function getLocalUserProfile(id: string) {
  const user = getUser(id);
  if (!user) throw new Error("This profile could not be found.");
  const profile = { ...user };
  Reflect.deleteProperty(profile, "passwordHash");
  return profile;
}

export function getLocalSuggestedUsers() {
  ensureDemoFeed();
  const currentUser = getUser(currentUserId());
  if (!currentUser) throw new Error("Your local account could not be found. Please sign in again.");
  const following = new Set(currentUser.following);
  return read<StoredUser[]>(USERS_KEY, [])
    .filter((user) => user._id !== currentUser._id && !following.has(user._id))
    .sort((first, second) => second.followersCount - first.followersCount)
    .map((user) => {
      const profile = { ...user };
      Reflect.deleteProperty(profile, "passwordHash");
      return profile;
    });
}

export function getLocalCommunityUsers() {
  ensureDemoFeed();
  const currentUser = getUser(currentUserId());
  if (!currentUser) throw new Error("Your local account could not be found. Please sign in again.");
  const following = new Set(currentUser.following);
  return read<StoredUser[]>(USERS_KEY, [])
    .filter((user) => user._id !== currentUser._id)
    .map((user) => {
      const profile = { ...user, isFollowing: following.has(user._id) };
      Reflect.deleteProperty(profile, "passwordHash");
      return profile;
    });
}

export function toggleLocalFollow(targetId: string) {
  const currentId = currentUserId();
  if (currentId === targetId) throw new Error("You cannot follow your own account.");
  const users = read<StoredUser[]>(USERS_KEY, []);
  const currentUser = users.find((user) => user._id === currentId);
  const targetUser = users.find((user) => user._id === targetId);
  if (!currentUser || !targetUser) throw new Error("This profile could not be found.");

  currentUser.following ??= [];
  targetUser.followers ??= [];
  const isFollowing = currentUser.following.includes(targetId);
  currentUser.following = isFollowing
    ? currentUser.following.filter((id) => id !== targetId)
    : [...currentUser.following, targetId];
  targetUser.followers = isFollowing
    ? targetUser.followers.filter((id) => id !== currentId)
    : [...targetUser.followers, currentId];
  currentUser.followingCount = currentUser.following.length;
  targetUser.followersCount = targetUser.followers.length;
  write(USERS_KEY, users);
  if (!isFollowing) {
    addLocalNotification(targetId, toPublicUser(currentUser), "follow");
  }
  return !isFollowing;
}

export function getLocalFeed() {
  ensureDemoFeed();
  const currentId = localStorage.getItem(CURRENT_USER_KEY);
  const currentUser = currentId ? getUser(currentId) : null;
  const bookmarks = new Set(currentUser?.bookmarks ?? []);
  return sortNewest(read<PostCardI[]>(POSTS_KEY, [])).map((post) => ({
    ...post,
    bookmarked: bookmarks.has(post._id),
  }));
}

function ensureDemoFeed() {
  if (localStorage.getItem(FEED_SEED_KEY) === "3") return;
  const users = read<StoredUser[]>(USERS_KEY, []);
  const now = Date.now();
  const demoUsers: StoredUser[] = [
    makeDemoUser("demo-maya", "Maya Hassan", "mayahassan"),
    makeDemoUser("demo-omar", "Omar Ali", "omarali"),
    makeDemoUser("demo-nour", "Nour Ahmed", "nourahmed"),
  ];
  const demoPosts: PostCardI[] = [
    makeDemoPost("demo-post-maya", "Taking time to slow down and enjoy the small wins this week. What's one thing you're proud of today? 🌿", demoUsers[0], now - 45 * 60_000, "/demo-post-landscape.svg"),
    makeDemoPost("demo-post-omar", "Weekend coffee, a good book, and a quiet morning. ☕📚", demoUsers[1], now - 3 * 60 * 60_000, "/demo-post-coffee.svg"),
    makeDemoPost("demo-post-nour", "A little reminder to keep going. Progress is progress, no matter how small. ✨", demoUsers[2], now - 7 * 60 * 60_000, "/demo-post-garden.svg"),
  ];
  const existingPosts = read<PostCardI[]>(POSTS_KEY, []);
  const existingPostIds = new Set(existingPosts.map((post) => post._id));
  const demoPostById = new Map(demoPosts.map((post) => [post._id, post]));
  write(
    USERS_KEY,
    [...users, ...demoUsers.filter((demo) => !users.some((user) => user._id === demo._id))],
  );
  write(
    POSTS_KEY,
    [
      ...existingPosts.map((post) => {
        const demoPost = demoPostById.get(post._id);
        return demoPost ? { ...post, image: post.image ?? demoPost.image } : post;
      }),
      ...demoPosts.filter((post) => !existingPostIds.has(post._id)),
    ],
  );
  localStorage.setItem(FEED_SEED_KEY, "3");
}

function makeDemoUser(id: string, name: string, username: string): StoredUser {
  return {
    _id: id,
    id,
    name,
    username,
    email: `${username}@demo.eloop.local`,
    gender: "",
    dateOfBirth: "",
    photo: initialsAvatar(name),
    cover: "",
    bookmarks: [],
    followers: [],
    following: [],
    createdAt: new Date().toISOString(),
    followersCount: 0,
    followingCount: 0,
    passwordHash: "",
  };
}

function makeDemoPost(id: string, body: string, user: StoredUser, createdAt: number, image: string): PostCardI {
  return {
    _id: id,
    id,
    body,
    image,
    privacy: "Public",
    user: toPublicUser(user),
    likes: [],
    createdAt: new Date(createdAt).toISOString(),
    commentsCount: 0,
    sharesCount: 0,
    likesCount: 0,
    isShare: false,
    bookmarked: false,
  };
}

export function getLocalSavedPosts() {
  const user = getUser(currentUserId());
  if (!user) throw new Error("Your local account could not be found. Please sign in again.");
  const saved = new Set(user.bookmarks ?? []);
  return getLocalFeed().filter((post) => saved.has(post._id));
}

export function toggleLocalBookmark(postId: string) {
  const userId = currentUserId();
  const users = read<StoredUser[]>(USERS_KEY, []);
  const user = users.find((candidate) => candidate._id === userId);
  if (!user) throw new Error("Your local account could not be found. Please sign in again.");
  if (!read<PostCardI[]>(POSTS_KEY, []).some((post) => post._id === postId)) {
    throw new Error("This post could not be found.");
  }
  user.bookmarks ??= [];
  const isSaved = user.bookmarks.includes(postId);
  user.bookmarks = isSaved
    ? user.bookmarks.filter((id) => id !== postId)
    : [...user.bookmarks, postId];
  write(USERS_KEY, users);
  return !isSaved;
}

export function getLocalUserPosts(userId: string) {
  return getLocalFeed().filter((post) => post.user._id === userId);
}

export function getLocalPost(id: string) {
  const post = read<PostCardI[]>(POSTS_KEY, []).find((item) => item._id === id);
  if (!post) throw new Error("This post could not be found.");
  return post;
}

export async function createLocalPost(formData: FormData) {
  const user = getLocalProfile();
  const body = String(formData.get("body") ?? "").trim();
  const image = await imageData(formData.get("image") as File | null);
  if (!body && !image) throw new Error("Write something or add a photo before posting.");
  const post: PostCardI = {
    _id: crypto.randomUUID(),
    id: "",
    body,
    image,
    privacy: String(formData.get("privacy") ?? "Public"),
    user: toPublicUser(user),
    likes: [],
    createdAt: new Date().toISOString(),
    commentsCount: 0,
    sharesCount: 0,
    likesCount: 0,
    isShare: false,
    bookmarked: false,
  };
  post.id = post._id;
  write(POSTS_KEY, [post, ...read<PostCardI[]>(POSTS_KEY, [])]);
  return post;
}

export async function updateLocalPost(id: string, formData: FormData) {
  const userId = currentUserId();
  const posts = read<PostCardI[]>(POSTS_KEY, []);
  const post = posts.find((item) => item._id === id);
  if (!post) throw new Error("This post could not be found.");
  if (post.user._id !== userId) throw new Error("You can only edit your own posts.");

  const body = formData.get("body");
  if (typeof body === "string") post.body = body.trim();
  const image = formData.get("image");
  if (formData.get("removeImage") === "true") post.image = undefined;
  else if (image instanceof File && image.size > 0) post.image = await imageData(image);
  if (!post.body && !post.image) throw new Error("A post must contain text or a photo.");
  write(POSTS_KEY, posts);
  return post;
}

export function deleteLocalPost(id: string) {
  const userId = currentUserId();
  const posts = read<PostCardI[]>(POSTS_KEY, []);
  const post = posts.find((item) => item._id === id);
  if (!post) throw new Error("This post could not be found.");
  if (post.user._id !== userId) throw new Error("You can only delete your own posts.");
  write(POSTS_KEY, posts.filter((item) => item._id !== id));
  write(
    COMMENTS_KEY,
    read<LocalComment[]>(COMMENTS_KEY, []).filter((comment) => comment.post !== id),
  );
}

export function toggleLocalLike(id: string) {
  const userId = currentUserId();
  const posts = read<PostCardI[]>(POSTS_KEY, []);
  const post = posts.find((item) => item._id === id);
  if (!post) throw new Error("This post could not be found.");
  post.likes ??= [];
  const isLiking = !post.likes.includes(userId);
  const actor = isLiking ? getUser(userId) : null;
  if (isLiking && !actor) {
    throw new Error("Your local account could not be found. Please sign in again.");
  }
  post.likes = !isLiking
    ? post.likes.filter((like) => like !== userId)
    : [...post.likes, userId];
  post.likesCount = post.likes.length;
  write(POSTS_KEY, posts);
  if (actor) {
    addLocalNotification(post.user._id, toPublicUser(actor), "like", post._id);
  }
  return post;
}

export function shareLocalPost(id: string) {
  const posts = read<PostCardI[]>(POSTS_KEY, []);
  const post = posts.find((item) => item._id === id);
  if (!post) throw new Error("This post could not be found.");
  post.sharesCount += 1;
  write(POSTS_KEY, posts);
  return post;
}

export function getLocalComments(postId: string) {
  getLocalPost(postId);
  return sortNewest(
    read<LocalComment[]>(COMMENTS_KEY, []).filter((comment) => comment.post === postId),
  );
}

export async function createLocalComment(postId: string, formData: FormData) {
  const user = getLocalProfile();
  const content = String(formData.get("content") ?? "").trim();
  const image = await imageData(formData.get("image") as File | null);
  if (!content && !image) throw new Error("Write a comment or add a photo before sending.");
  const post = getLocalPost(postId);
  const comment: LocalComment = {
    _id: crypto.randomUUID(),
    content,
    commentCreator: toPublicUser(user),
    post: postId,
    parentComment: null,
    likes: [],
    createdAt: new Date().toISOString(),
    repliesCount: 0,
    image,
  };
  const comments = read<LocalComment[]>(COMMENTS_KEY, []);
  write(COMMENTS_KEY, [comment, ...comments]);
  post.commentsCount = comments.filter((item) => item.post === postId).length + 1;
  post.topComment = {
    ...comment,
    commentCreator: { ...comment.commentCreator, content: comment.content },
    parentComment: null,
  };
  write(
    POSTS_KEY,
    read<PostCardI[]>(POSTS_KEY, []).map((item) => (item._id === postId ? post : item)),
  );
  addLocalNotification(post.user._id, toPublicUser(user), "comment", postId, content);
  return comment;
}

export function updateLocalComment(id: string, content: string) {
  const userId = currentUserId();
  const comments = read<LocalComment[]>(COMMENTS_KEY, []);
  const comment = comments.find((item) => item._id === id);
  if (!comment) throw new Error("This comment could not be found.");
  if (comment.commentCreator._id !== userId) {
    throw new Error("You can only edit your own comments.");
  }
  if (!content.trim()) throw new Error("A comment cannot be empty.");
  comment.content = content.trim();
  write(COMMENTS_KEY, comments);
  return comment;
}

export function deleteLocalComment(id: string) {
  const userId = currentUserId();
  const comments = read<LocalComment[]>(COMMENTS_KEY, []);
  const comment = comments.find((item) => item._id === id);
  if (!comment) throw new Error("This comment could not be found.");
  if (comment.commentCreator._id !== userId) {
    throw new Error("You can only delete your own comments.");
  }
  const remaining = comments.filter((item) => item._id !== id);
  write(COMMENTS_KEY, remaining);
  const post = getLocalPost(comment.post);
  post.commentsCount = remaining.filter((item) => item.post === comment.post).length;
  post.topComment = getLocalComments(comment.post)[0]
    ? {
        ...getLocalComments(comment.post)[0],
        commentCreator: {
          ...getLocalComments(comment.post)[0].commentCreator,
          content: getLocalComments(comment.post)[0].content,
        },
        parentComment: null,
      }
    : undefined;
  write(
    POSTS_KEY,
    read<PostCardI[]>(POSTS_KEY, []).map((item) =>
      item._id === comment.post ? post : item,
    ),
  );
}
