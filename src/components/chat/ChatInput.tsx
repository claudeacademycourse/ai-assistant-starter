"use client";

import { useRef } from "react";
import { SendHorizonal } from "lucide-react";

type ChatInputProps = {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
  disabled: boolean;
};

/**
 * ChatInput
 *
 * The input bar at the bottom of the chat.
 * Supports:
 *  - typing a message
 *  - pressing Enter to send (Shift+Enter for newline)
 *  - clicking the "Ask" button
 *  - disabled state while the AI is thinking
 */
export function ChatInput({ value, onChange, onSubmit, disabled }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    // Send on Enter, but allow Shift+Enter for a new line
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!disabled && value.trim()) onSubmit();
    }
  }

  function handleInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
    onChange(e.target.value);

    // Auto-resize the textarea as the user types (up to ~5 lines)
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
    }
  }

  const canSend = !disabled && value.trim().length > 0;

  return (
    <div className="border-t border-surface-border bg-[#092327] p-4">
      <div
        className={`
          flex items-end gap-3 bg-surface-card border rounded-2xl px-4 py-3
          glow-border transition-all duration-200
          ${disabled ? "border-surface-border opacity-60" : "border-surface-border"}
        `}
      >
        {/* Textarea grows with content */}
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={disabled ? "Thinking…" : "Ask anything…"}
          className="
            flex-1 bg-transparent text-sm text-white placeholder-slate-500
            resize-none outline-none leading-relaxed
            disabled:cursor-not-allowed
          "
          style={{ minHeight: "24px", maxHeight: "140px" }}
        />

        {/* Send button */}
        <button
          onClick={onSubmit}
          disabled={!canSend}
          aria-label="Send message"
          className={`
            flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center
            transition-all duration-150
            ${canSend
              ? "bg-brand-teal hover:bg-[#00c4c0] text-[#092327] shadow-lg shadow-brand-teal/20 hover:scale-105 active:scale-95"
              : "bg-surface-hover text-surface-border cursor-not-allowed"
            }
          `}
        >
          <SendHorizonal size={15} />
        </button>
      </div>

      <p className="text-center text-[11px] text-slate-600 mt-2">
        Press <kbd className="font-mono">Enter</kbd> to send &middot; <kbd className="font-mono">Shift+Enter</kbd> for a new line
      </p>
    </div>
  );
}
