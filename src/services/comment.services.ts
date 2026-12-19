import {
  createLocalComment,
  deleteLocalComment,
  getLocalComments,
  updateLocalComment,
} from "./localStore";

export async function getPostComment(id: string) {
  return { data: { data: { comments: getLocalComments(id) } } };
}

export async function createComment(id: string, formData: FormData) {
  const comment = await createLocalComment(id, formData);
  return { data: { data: { comment } } };
}

export function updateComment(id: string, content: string) {
  return updateLocalComment(id, content);
}

export function deleteComment(id: string) {
  deleteLocalComment(id);
}
