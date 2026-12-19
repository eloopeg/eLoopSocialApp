import { Image, Send, XCircleIcon } from "lucide-react";
import { useRef, useState } from "react";
import { createComment } from "../../services/comment.services";
import { useContext } from "react";
import { userProfileContext } from "../Context/UserProfileContext";
import EmojiPicker from "./EmojiPicker";
export default function PostComment({ postId , refetchPosts }: { postId: string , refetchPosts:()=> void }) {
  const { userData } = useContext(userProfileContext)!;
  // TO SELECT THE INPUT (UNCONTROLLED COMPONENTS)
  const imgInput = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [userImg, setUserImg] = useState<File | null>();
  const [error, setError] = useState("");

  function chooseFile() {
    imgInput.current?.click();
  }

  function getImgURL() {
    const file = imgInput.current?.files?.[0];
    if (file) setUserImg(file);
  }
  //controlled Components to receive the Value from the user
  const [userComment, setUserComment] = useState<string>("");

  function insertEmoji(emoji: string) {
    const textarea = textareaRef.current;
    const start = textarea?.selectionStart ?? userComment.length;
    const end = textarea?.selectionEnd ?? start;
    const nextComment = `${userComment.slice(0, start)}${emoji}${userComment.slice(end)}`;
    setUserComment(nextComment);
    requestAnimationFrame(() => {
      textarea?.focus();
      textarea?.setSelectionRange(start + emoji.length, start + emoji.length);
    });
  }

  async function addComment() {
    setError("");
    const formData = new FormData();
    if (userComment) {
      formData.append("content", userComment);
    }
    if (userImg) {
      formData.append("image", userImg);
    }
    try {
      await createComment(postId, formData);
      setUserComment("");
      setUserImg(null);
      if (imgInput.current) imgInput.current.value = "";
      refetchPosts();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not post your comment.");
    }
  }
  
  return (
    <div className="rounded-3xl">
      <div className="flex items-start gap-3 p-4">
        {/* Avatar */}
        <img src={userData?.photo} alt="" className="size-10 shrink-0 rounded-full object-cover" />

        {/* Comment box */}
        <div className="min-w-0 flex-1 rounded-2xl bg-slate-100 px-3 py-2">
          <textarea
            ref={textareaRef}
            onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            void addComment();
          }
            }}
            onChange={(e) => {
              setUserComment(e.target.value);
            }}
            value={userComment}
            placeholder={`Comment as ${userData?.name ?? "you"}...`}
            rows={2}
            className="w-full resize-none bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />

          {/* Toolbar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  chooseFile();
                }}
                className="rounded-full p-2 text-slate-500 hover:bg-slate-200"
              >
                <input ref={imgInput} onChange={getImgURL} type="file" hidden />
                <Image size={18} />
              </button>
              <EmojiPicker iconOnly onSelect={insertEmoji} />
            </div>
            <button
              onClick={addComment}
              type="button"
              disabled={!userComment.trim() && !userImg}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500 text-white hover:bg-blue-600"
            >
              <Send size={16} />
            </button>
          </div>
          {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
          {userImg && (
            <div className="mt-3 bg-gray-300 p-2 w-37.5">
              <XCircleIcon
                onClick={() => {
                  setUserImg(null);
                }}
              />
              <img
                src={URL.createObjectURL(userImg)}
                alt=""
                className="w-full"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
