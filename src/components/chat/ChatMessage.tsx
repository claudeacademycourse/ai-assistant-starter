"use client";

import { Sparkles, User } from "lucide-react";
import type { Message } from "@/lib/fake-ai";

type ChatMessageProps = {
  message: Message;
};

/**
 * ChatMessage
 *
 * Renders a single message bubble.
 * User messages appear on the right (indigo tint).
 * Assistant messages appear on the left (dark card style).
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
            ? "bg-indigo-600"
            : "bg-violet-950 border border-violet-800/50"
        }`}
      >
        {isUser ? (
          <User size={16} className="text-white" />
        ) : (
          <Sparkles size={14} className="text-violet-400" />
        )}
      </div>

      {/* Bubble */}
      <div
        className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? "bg-indigo-600 text-white rounded-tr-sm"
            : "bg-surface-card border border-surface-border text-slate-200 rounded-tl-sm"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}
