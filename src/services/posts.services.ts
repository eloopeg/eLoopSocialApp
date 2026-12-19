import {
  createLocalPost,
  deleteLocalPost,
  getLocalPost,
  getLocalSavedPosts,
  shareLocalPost,
  toggleLocalBookmark,
  toggleLocalLike,
  updateLocalPost,
} from "./localStore";

export async function getSinglePost(id: string) {
  return { data: { data: { post: getLocalPost(id) } } };
}

export async function createPost(formData: FormData) {
  const post = await createLocalPost(formData);
  return { data: { data: { post } } };
}

export async function updatePost(id: string, formData: FormData) {
  const post = await updateLocalPost(id, formData);
  return { data: { data: { post } } };
}

export async function deletePost(id: string) {
  deleteLocalPost(id);
}

export function togglePostLike(id: string) {
  return toggleLocalLike(id);
}

export function sharePost(id: string) {
  return shareLocalPost(id);
}

export async function getSavedPosts() {
  return { data: { data: { posts: getLocalSavedPosts() } } };
}

export function toggleBookmark(id: string) {
  return toggleLocalBookmark(id);
}
