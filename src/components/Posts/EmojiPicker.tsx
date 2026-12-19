import { Smile } from "lucide-react";
import { useState } from "react";

const emojis = [
  "😀", "😃", "😄", "😁", "😆", "😂", "🤣", "😊",
  "😍", "🥰", "😘", "😎", "🤔", "😭", "😢", "😡",
  "👍", "👏", "🙏", "💪", "🔥", "❤️", "💯", "🎉",
  "✨", "🌟", "☀️", "🌈", "☕", "🎂", "⚽", "🚀",
];

export default function EmojiPicker({
  onSelect,
  iconOnly = false,
}: {
  onSelect: (emoji: string) => void;
  iconOnly?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Add emoji"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className={`flex items-center text-xs font-semibold text-slate-600 transition hover:bg-amber-50 hover:text-amber-600 ${
          iconOnly
            ? "rounded-full p-2"
            : "gap-2 rounded-xl px-2.5 py-2 sm:px-3 sm:text-sm"
        }`}
      >
        <Smile size={18} className="text-amber-500" />
        {!iconOnly && "Emoji"}
      </button>
      {isOpen && (
        <div
          role="group"
          aria-label="Choose an emoji"
          className="absolute bottom-full left-0 z-30 mb-2 grid w-64 grid-cols-8 gap-1 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"
        >
          {emojis.map((emoji) => (
            <button
              key={emoji}
              type="button"
              aria-label={`Insert ${emoji}`}
              onClick={() => {
                onSelect(emoji);
                setIsOpen(false);
              }}
              className="rounded-lg p-1.5 text-xl leading-none hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
