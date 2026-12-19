import { getLocalFeed } from "./localStore";

export async function getFeedPost() {
  return { data: { data: { posts: getLocalFeed() } } };
}
