import { Edit, Image, Send } from "lucide-react";
import { useRef, useState } from "react";
import { updatePost } from "../../services/posts.services";
import type { PostCardI } from "../../Types/postCard";
import EmojiPicker from "./EmojiPicker";

export default function EditPost({ setShowEditPost, post, refetchPosts }: {
  setShowEditPost: (show: boolean) => void;
  post: PostCardI;
  refetchPosts: () => void;
}) {
  const [userEditPostContent, setUserEditPostContent] = useState(post.body ?? "");
  const [userEditPostImg, setUserEditPostImg] = useState<File | null | string>(
    null,
  );
  const imgInput = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [error, setError] = useState("");
  function chooseFile() {
    imgInput.current?.click();
  }
  function getImgURL() {
    const file = imgInput.current?.files?.[0];
    if (file) setUserEditPostImg(file);
  }

  function insertEmoji(emoji: string) {
    const textarea = textareaRef.current;
    const start = textarea?.selectionStart ?? userEditPostContent.length;
    const end = textarea?.selectionEnd ?? start;
    const nextContent = `${userEditPostContent.slice(0, start)}${emoji}${userEditPostContent.slice(end)}`;
    setUserEditPostContent(nextContent);
    requestAnimationFrame(() => {
      textarea?.focus();
      textarea?.setSelectionRange(start + emoji.length, start + emoji.length);
    });
  }

  async function editPost() {
    const formData = new FormData();
    formData.append("body", userEditPostContent);
    if (userEditPostImg instanceof File) {
      formData.append("image", userEditPostImg);
    }
    if (!userEditPostImg) formData.append("removeImage", "true");
    setError("");
    try {
      await updatePost(post._id, formData);
      refetchPosts()
      setUserEditPostContent("")
      setUserEditPostImg(null)
      setShowEditPost(false)
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not update your post.");
    }
  }

  return (
    <>
      <div className="px-5 pb-3 pt-5">
        <textarea
          ref={textareaRef}
          value={userEditPostContent}
          onChange={(e) => {
            setUserEditPostContent(e.target.value);
          }}
          placeholder="What's on your mind, Ahmed?"
          rows={4}
          className="min-h-32 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-[15px] leading-7 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-rose-300 focus:bg-white focus:ring-4 focus:ring-rose-100"
        />
        {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
        {userEditPostImg && (
          <>
            <img
              src={
                typeof userEditPostImg == "string"
                  ? userEditPostImg
                  : URL.createObjectURL(userEditPostImg!)
              }
              alt={post.body}
              className="max-h-112.5 w-full object-cover"
            />
            <button type="button" className="mt-2 text-sm text-red-600" onClick={() => setUserEditPostImg(null)}>Remove photo</button>
          </>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={chooseFile}
            type="button"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-600 active:scale-95 sm:text-sm"
          >
            <input type="file" hidden ref={imgInput} onChange={getImgURL} />
            <Image size={18} className="text-emerald-500" />
            Photo/video
          </button>

          <EmojiPicker onSelect={insertEmoji} />
        </div>

        <div className="flex gap-1">
          <button
            onClick={editPost}
            type="button"
            className="flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-rose-600/25 transition hover:from-blue-600 hover:to-blue-700 hover:shadow-lg hover:shadow-blue-600/30 active:scale-95"
          >
            Edit Post
            <Edit size={15} />
          </button>
          <button
            onClick={() => {
              setShowEditPost(false);
            }}
            type="button"
            className="flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-rose-600/25 transition hover:from-rose-600 hover:to-rose-700 hover:shadow-lg hover:shadow-rose-600/30 active:scale-95"
          >
            Cancel
            <Send size={15} />
          </button>
        </div>
      </div>
    </>
  );
}
