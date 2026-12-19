import {
  Globe,
  MoreHorizontal,
  ThumbsUp,
  MessageCircle,
  Share2,
  Pencil,
  Trash2,
  Check,
  X,
  Bookmark,
} from "lucide-react";
import type { PostCardI } from "../../Types/postCard";
import { Link } from "react-router";
import PostComment from "./PostComment";
import { useContext, useState } from "react";
import { Button, Dropdown, Label } from "@heroui/react";
import { userProfileContext } from "../Context/UserProfileContext";
import EditPost from "./EditPost";
import {
  deletePost,
  toggleBookmark,
  sharePost,
  togglePostLike,
} from "../../services/posts.services";
import {
  deleteComment,
  getPostComment,
  updateComment,
} from "../../services/comment.services";
import type { PostCommentI } from "../../Types/postComments";
import ConfirmDialog from "../ConfirmDialog/ConfirmDialog";

export default function PostCard({
  post,
  refetchPosts,
}: {
  post: PostCardI;
  refetchPosts: () => void;
}) {
  const [showCommentInput, setShowCommentInput] = useState(false);
  const { userData } = useContext(userProfileContext)!;
  const [showEditPost, setShowEditPost] = useState(false);
  const [comments, setComments] = useState<PostCommentI[]>([]);
  const [commentsExpanded, setCommentsExpanded] = useState(false);
  const [editingComment, setEditingComment] = useState<string | null>(null);
  const [commentDraft, setCommentDraft] = useState("");
  const [error, setError] = useState("");
  const [bookmarked, setBookmarked] = useState(Boolean(post.bookmarked));
  const [confirmation, setConfirmation] = useState<{
    title: string;
    message: string;
    onConfirm: () => void;
  } | null>(null);
  const liked = Boolean(userData && post.likes?.includes(userData._id));

  async function refreshComments() {
    try {
      const { data } = await getPostComment(post._id);
      setComments(data.data.comments);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load comments.");
    }
  }

  async function toggleComments() {
    const expanded = !commentsExpanded;
    setCommentsExpanded(expanded);
    setShowCommentInput(expanded);
    if (expanded) await refreshComments();
  }

  async function deleteUserPost() {
    try {
      await deletePost(post._id);
      refetchPosts();
      setConfirmation(null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not delete the post.");
    }
  }

  async function toggleLike() {
    try {
      await togglePostLike(post._id);
      refetchPosts();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not like this post.");
    }
  }

  async function shareThisPost() {
    try {
      await sharePost(post._id);
      await navigator.clipboard.writeText(`${window.location.origin}/postDetails/${post._id}`);
      refetchPosts();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not share this post.");
    }
  }

  function toggleSavedPost() {
    try {
      setBookmarked(toggleBookmark(post._id));
      refetchPosts();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not update saved posts.");
    }
  }

  async function saveCommentEdit(commentId: string) {
    try {
      updateComment(commentId, commentDraft);
      setEditingComment(null);
      await refreshComments();
      refetchPosts();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not update the comment.");
    }
  }

  async function removeComment(commentId: string) {
    try {
      deleteComment(commentId);
      await refreshComments();
      refetchPosts();
      setConfirmation(null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not delete the comment.");
    }
  }

  return (
    <>
    <article className="mb-5 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-start justify-between p-4">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={post.user.photo}
            alt=""
            className="size-11 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-slate-900">{post.user.name}</h3>
            <p className="truncate text-xs text-slate-500">@{post.user.username}</p>
            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
              <span>{new Date(post.createdAt).toLocaleString()}</span>
              <span>·</span><Globe size={13} /><span>{post.privacy}</span>
            </div>
          </div>
        </div>
        {userData?._id === post.user._id && (
          <Dropdown>
            <Button aria-label="Post menu" variant="ghost"><MoreHorizontal size={21} /></Button>
            <Dropdown.Popover>
              <Dropdown.Menu>
                <Dropdown.Item id="edit-post" textValue="Edit post" onClick={() => setShowEditPost(true)}>
                  <Pencil size={16} /><Label>Edit post</Label>
                </Dropdown.Item>
                <Dropdown.Item id="delete-post" textValue="Delete post" onClick={() => setConfirmation({
                  title: "Delete this post?",
                  message: "This post and all of its comments will be permanently removed from this browser.",
                  onConfirm: () => { void deleteUserPost(); },
                })} variant="danger">
                  <Trash2 size={16} /><Label>Delete post</Label>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
        )}
      </div>

      {showEditPost ? (
        <EditPost post={post} setShowEditPost={setShowEditPost} refetchPosts={refetchPosts} />
      ) : (
        <>
          {post.body && <div className="px-4 pb-3"><p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">{post.body}</p></div>}
          {post.image && <img src={post.image} alt="Post attachment" className="max-h-[34rem] w-full object-cover" />}
        </>
      )}

      <div className="flex items-center justify-between px-4 py-3 text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <span className="flex size-5 items-center justify-center rounded-full bg-blue-600 text-white"><ThumbsUp size={11} fill="currentColor" /></span>
          <span>{post.likesCount} likes</span>
        </div>
        <Link to={`/postDetails/${post._id}`} className="hover:underline">{post.commentsCount} comments · {post.sharesCount} shares</Link>
      </div>
      <div className="mx-4 border-t border-slate-100" />
      <div className="grid grid-cols-4 gap-1 px-3 py-2">
        <button type="button" onClick={toggleLike} className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition hover:bg-slate-100 ${liked ? "text-blue-600" : "text-slate-600"}`}>
          <ThumbsUp size={18} fill={liked ? "currentColor" : "none"} />{liked ? "Liked" : "Like"}
        </button>
        <button type="button" onClick={toggleComments} className="flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100">
          <MessageCircle size={18} />Comment
        </button>
        <button type="button" onClick={shareThisPost} className="flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100">
          <Share2 size={18} />Share
        </button>
        <button type="button" onClick={toggleSavedPost} className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition hover:bg-slate-100 ${bookmarked ? "text-blue-600" : "text-slate-600"}`}>
          <Bookmark size={18} fill={bookmarked ? "currentColor" : "none"} />{bookmarked ? "Saved" : "Save"}
        </button>
      </div>

      {error && <p role="alert" className="px-4 py-2 text-sm text-red-600">{error}</p>}
      {commentsExpanded && (
        <div className="border-t border-slate-100 bg-slate-50/50 p-4">
          {comments.map((comment) => (
            <div key={comment._id} className="mb-3 flex items-start gap-2.5">
              <img src={comment.commentCreator.photo} alt="" className="size-9 shrink-0 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <div className="rounded-2xl bg-white px-3 py-2.5 shadow-sm">
                  <h5 className="text-xs font-bold text-slate-900">{comment.commentCreator.name}</h5>
                  {editingComment === comment._id ? (
                    <textarea autoFocus value={commentDraft} onChange={(event) => setCommentDraft(event.target.value)} className="mt-1 w-full resize-y rounded-lg border border-slate-200 p-2 text-sm outline-none focus:border-blue-400" />
                  ) : <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-600">{comment.content}</p>}
                  {comment.image && <img src={comment.image} alt="Comment attachment" className="mt-2 max-h-60 rounded-lg object-cover" />}
                </div>
                <div className="mt-1.5 flex items-center gap-3 px-2 text-xs font-semibold text-slate-400">
                  <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                  {userData?._id === comment.commentCreator._id && (editingComment === comment._id ? (
                    <>
                      <button type="button" onClick={() => saveCommentEdit(comment._id)} className="text-blue-600"><Check size={14} /></button>
                      <button type="button" onClick={() => setEditingComment(null)}><X size={14} /></button>
                    </>
                  ) : (
                    <>
                      <button type="button" onClick={() => { setEditingComment(comment._id); setCommentDraft(comment.content); }} className="hover:text-blue-600">Edit</button>
                      <button type="button" onClick={() => setConfirmation({
                        title: "Delete this comment?",
                        message: "This comment will be permanently removed.",
                        onConfirm: () => { void removeComment(comment._id); },
                      })} className="hover:text-red-600">Delete</button>
                    </>
                  ))}
                </div>
              </div>
            </div>
          ))}
          {comments.length === 0 && <p className="mb-2 text-sm text-slate-500">No comments yet. Start the conversation.</p>}
          {showCommentInput && <PostComment postId={post._id} refetchPosts={async () => { await refreshComments(); refetchPosts(); }} />}
        </div>
      )}
    </article>
    {confirmation && (
      <ConfirmDialog
        title={confirmation.title}
        message={confirmation.message}
        onCancel={() => setConfirmation(null)}
        onConfirm={confirmation.onConfirm}
      />
    )}
    </>
  );
}
