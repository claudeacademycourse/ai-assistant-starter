"use client";

import { Sparkles } from "lucide-react";

/**
 * TypingIndicator
 *
 * Shows the animated "Thinking..." dots while the AI
 * is generating a response.
 */
export function TypingIndicator() {
  return (
    <div className="flex gap-3 animate-fade-in">
      {/* Avatar matches the assistant avatar in ChatMessage */}
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-surface-card border border-surface-border flex items-center justify-center">
        <Sparkles size={14} className="text-brand-teal" />
      </div>

      {/* Bubble with three pulsing dots */}
      <div className="bg-surface-card border border-surface-border rounded-2xl rounded-tl-sm px-4 py-3.5 flex items-center gap-1.5">
        <span
          className="w-1.5 h-1.5 bg-brand-teal/60 rounded-full animate-pulse-dot"
          style={{ animationDelay: "0ms" }}
        />
        <span
          className="w-1.5 h-1.5 bg-brand-teal/60 rounded-full animate-pulse-dot"
          style={{ animationDelay: "200ms" }}
        />
        <span
          className="w-1.5 h-1.5 bg-brand-teal/60 rounded-full animate-pulse-dot"
          style={{ animationDelay: "400ms" }}
        />
      </div>
    </div>
  );
}
