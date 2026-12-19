import {
  getLocalProfile,
  getLocalCommunityUsers,
  getLocalSuggestedUsers,
  getLocalUserPosts,
  getLocalUserProfile,
  toggleLocalFollow,
} from "./localStore";

export async function getMyProfile() {
  return { data: { data: { user: getLocalProfile() } } };
}

export async function getMyPosts(id: string) {
  return { data: { data: { posts: getLocalUserPosts(id) } } };
}

export async function getUserProfile(id: string) {
  return { data: { data: { user: getLocalUserProfile(id) } } };
}

export async function getSuggestedUsers() {
  return { data: { data: { users: getLocalSuggestedUsers() } } };
}

export async function getCommunityUsers() {
  return { data: { data: { users: getLocalCommunityUsers() } } };
}

export async function toggleFollow(id: string) {
  return toggleLocalFollow(id);
}
