"use client";

import { Sparkles, User } from "lucide-react";
import type { Message } from "@/lib/fake-ai";

type ChatMessageProps = {
  message: Message;
};

/**
 * Converts a small subset of markdown to HTML spans:
 * - **bold** → <strong>
 * - newlines → <br />
 *
 * We keep this minimal on purpose — no extra library needed.
 */
function renderMarkdown(text: string): React.ReactNode {
  // Split on **...**  to handle bold segments
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    // Render newlines as line breaks
    return part.split("\n").map((line, j, arr) => (
      <span key={`${i}-${j}`}>
        {line}
        {j < arr.length - 1 && <br />}
      </span>
    ));
  });
}

/**
 * ChatMessage
 *
 * Renders a single message bubble.
 * User messages appear on the right (Air Force Blue).
 * Assistant messages appear on the left (Pine Teal card style).
 * Assistant text supports **bold** and line breaks.
 */
export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex gap-3 animate-slide-up ${
        isUser ? "flex-row-reverse" : "flex-row"
      }`}
    >
      {/* Avatar icon */}
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser
            ? "bg-brand-blue"
            : "bg-surface-card border border-surface-border"
        }`}
      >
        {isUser ? (
          <User size={16} className="text-white" />
        ) : (
          <Sparkles size={14} className="text-brand-teal" />
        )}
      </div>

      {/* Bubble */}
      <div
        className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? "bg-brand-blue text-white rounded-tr-sm"
            : "bg-surface-card border border-surface-border text-[#c8e8ea] rounded-tl-sm"
        }`}
      >
        {isUser ? message.content : renderMarkdown(message.content)}
      </div>
    </div>
  );
}
