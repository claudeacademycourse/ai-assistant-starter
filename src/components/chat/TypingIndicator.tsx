"use client";

import { Sparkles } from "lucide-react";

/**
 * TypingIndicator
 *
 * Shows the animated "Thinking..." dots while the AI
 * is generating a response. Uses the pulseDot keyframes
 * defined in tailwind.config.ts with staggered delays.
 */
export function TypingIndicator() {
  return (
    <div className="flex gap-3 animate-fade-in">
      {/* Avatar matches the assistant avatar in ChatMessage */}
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-violet-950 border border-violet-800/50 flex items-center justify-center">
        <Sparkles size={14} className="text-violet-400" />
      </div>

      {/* Bubble with three pulsing dots */}
      <div className="bg-surface-card border border-surface-border rounded-2xl rounded-tl-sm px-4 py-3.5 flex items-center gap-1.5">
        {/* Each dot has a longer delay than the previous one */}
        <span
          className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-pulse-dot"
          style={{ animationDelay: "0ms" }}
        />
        <span
          className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-pulse-dot"
          style={{ animationDelay: "200ms" }}
        />
        <span
          className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-pulse-dot"
          style={{ animationDelay: "400ms" }}
        />
      </div>
    </div>
  );
}
