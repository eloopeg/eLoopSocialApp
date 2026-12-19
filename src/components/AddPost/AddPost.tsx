import {
  Lock,
  ChevronDown,
  Image,
  Send,
  UserCircle,
  XCircleIcon,
} from "lucide-react";
import { useContext, useRef, useState } from "react";
import { createPost } from "../../services/posts.services";
import { userProfileContext } from "../Context/UserProfileContext";
import EmojiPicker from "../Posts/EmojiPicker";

export default function AddPost({
  refetchPosts,
}: {
  refetchPosts: () => void;
}) {
  const fileInput = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [userPostContent, setUserPostContent] = useState<string>("");
  const [userPostImg, setUserPostImg] = useState<File | null>(null);
  const [privacy, setPrivacy] = useState("Public");
  const { userData } = useContext(userProfileContext)!;
  const [error, setError] = useState("");

  function chooseFile() {
    fileInput.current?.click();
  }

  async function addPost() {
    setError("");
    const formData = new FormData();
    if (userPostContent) {
      formData.append("body", userPostContent);
    }
    formData.append("privacy", privacy);
    if (userPostImg) {
      formData.append("image", userPostImg);
    }
    try {
      await createPost(formData);
      refetchPosts();
      setUserPostContent("");
      setUserPostImg(null);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not publish your post.");
    }
  }

  function getImgURL() {
    const file = fileInput.current?.files?.[0];
    if (file) setUserPostImg(file);
  }

  function insertEmoji(emoji: string) {
    const textarea = textareaRef.current;
    const start = textarea?.selectionStart ?? userPostContent.length;
    const end = textarea?.selectionEnd ?? start;
    const nextContent = `${userPostContent.slice(0, start)}${emoji}${userPostContent.slice(end)}`;
    setUserPostContent(nextContent);
    requestAnimationFrame(() => {
      textarea?.focus();
      textarea?.setSelectionRange(start + emoji.length, start + emoji.length);
    });
  }

  return (
    <section className="mb-5 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-4">
        <UserCircle size={40} />
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-bold text-slate-900">{userData?.name}</h2>
          <label className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2 py-1 text-xs font-medium text-slate-500">
            <Lock size={12} />
            <select aria-label="Post audience" value={privacy} onChange={(event) => setPrivacy(event.target.value)} className="bg-transparent outline-none">
              <option>Public</option>
              <option>Friends</option>
              <option>Only me</option>
            </select>
            <ChevronDown size={13} />
          </label>
        </div>
      </div>

      {/* Text Composer */}
      <div className="px-4 py-4">
        <textarea
          ref={textareaRef}
          value={userPostContent}
          onChange={(e) => {
            setUserPostContent(e.target.value);
          }}
          placeholder={`What's on your mind, ${userData?.name ?? "you"}?`}
          rows={4}
          className="min-h-28 w-full resize-y bg-transparent text-sm leading-7 text-slate-800 outline-none placeholder:text-slate-400"
        />
      </div>
      {userPostImg && (
        <div className="mt-3 bg-gray-300 p-2 w-37.5">
          <button type="button" aria-label="Remove photo" onClick={() => {
              setUserPostImg(null);
          }}><XCircleIcon /></button>
          <img
            src={URL.createObjectURL(userPostImg)}
            alt=""
            className="w-full"
          />
        </div>
      )}
      {/* Divider */}
      <div className="mx-4 border-t border-slate-100" />
      {error && <p role="alert" className="px-4 pt-3 text-sm text-red-600">{error}</p>}

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-3 sm:px-4">
        <div className="flex flex-wrap items-center gap-1">
          <button
            onClick={chooseFile}
            type="button"
            className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-600 sm:px-3 sm:text-sm"
          >
            <input ref={fileInput} onChange={getImgURL} type="file" hidden />
            <Image size={18} className="text-emerald-500" />
            Photo/video
          </button>

          <EmojiPicker onSelect={insertEmoji} />
        </div>

        <button
          onClick={addPost}
          disabled={!userPostContent.trim() && !userPostImg}
          type="button"
          className="flex shrink-0 items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-rose-600/20 transition hover:bg-rose-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Post
          <Send size={15} />
        </button>
      </div>
    </section>
  );
}
