"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Sparkles, ArrowLeft, Lightbulb } from "lucide-react";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { TypingIndicator } from "@/components/chat/TypingIndicator";
import { ChatInput } from "@/components/chat/ChatInput";
import {
  getFakeAIResponse,
  createMessageId,
  type Message,
} from "@/lib/fake-ai";

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm your AI assistant for learning web design. Ask me about the parts of a website, where to find colors and inspiration, how to pick fonts, or anything else you're curious about. No coding experience needed — just ask!",
  timestamp: Date.now(),
};

const SUGGESTED_PROMPTS = [
  "What are the parts of a website?",
  "Where can I find color palettes for web design?",
  "Where can I find design inspiration?",
  "What is the difference between a font and a typeface?",
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  // Track which prompts have already been sent so we remove them from the panel
  const [usedPrompts, setUsedPrompts] = useState<Set<string>>(new Set());

  const bottomRef = useRef<HTMLDivElement>(null);

  // Show side panel once the user has sent at least one message
  const showSidePanel = messages.length > 1;
  // Show initial chips only before any message has been sent
  const showInitialChips = messages.length === 1 && !isThinking;
  // Prompts still available in the side panel
  const remainingPrompts = SUGGESTED_PROMPTS.filter((p) => !usedPrompts.has(p));

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  async function sendMessage(text: string, fromPrompt?: string) {
    if (!text.trim() || isThinking) return;

    if (fromPrompt) {
      setUsedPrompts((prev) => new Set([...prev, fromPrompt]));
    }

    const userMessage: Message = {
      id: createMessageId(),
      role: "user",
      content: text.trim(),
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsThinking(true);

    const responseText = await getFakeAIResponse(text.trim());

    const assistantMessage: Message = {
      id: createMessageId(),
      role: "assistant",
      content: responseText,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, assistantMessage]);
    setIsThinking(false);
  }

  function handleSend() {
    sendMessage(input);
  }

  function handlePromptClick(prompt: string) {
    sendMessage(prompt, prompt);
  }

  return (
    <div className="flex flex-col h-screen bg-[#17191a]">
      {/* ── Header ── */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-surface-border bg-[#092327] flex-shrink-0">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm text-brand-sky/60 hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
          Back
        </Link>
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Sparkles size={16} className="text-brand-teal" />
          AI Assistant
        </div>
        <div className="flex items-center gap-1.5 text-xs text-brand-sky/50">
          <span className="w-2 h-2 bg-brand-teal rounded-full inline-block" />
          Online
        </div>
      </header>

      {/* ── Content row: messages + side panel ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* ── Messages column ── */}
        <div className="flex-1 overflow-y-auto chat-scroll px-4 py-6 min-w-0">
          <div className="max-w-2xl mx-auto flex flex-col gap-4">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}

            {isThinking && <TypingIndicator />}

            {/* Initial prompt chips — visible only before first message */}
            {showInitialChips && (
              <div className="mt-2 animate-fade-in">
                <p className="text-xs text-brand-sky/40 mb-3 text-center">
                  Try a suggested question:
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {SUGGESTED_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => handlePromptClick(prompt)}
                      className="text-xs px-3 py-2 rounded-xl border border-surface-border bg-surface-card text-brand-sky/70 hover:border-brand-teal/50 hover:text-white transition-all duration-150"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        </div>

        {/* ── Side panel — slides in from the right after first message ── */}
        <div
          className={`
            flex-shrink-0 border-l border-surface-border bg-[#0e1c1c]
            overflow-hidden
            transition-all duration-500 ease-out
            ${showSidePanel && remainingPrompts.length > 0
              ? "w-56 opacity-100"
              : "w-0 opacity-0"
            }
          `}
        >
          {/* Inner wrapper keeps content at fixed width while the outer animates */}
          <div className="w-56 p-4 h-full flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb size={13} className="text-brand-teal flex-shrink-0" />
              <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-sky/50">
                Keep exploring
              </p>
            </div>

            <div className="flex flex-col gap-2">
              {remainingPrompts.map((prompt, i) => (
                <button
                  key={prompt}
                  onClick={() => handlePromptClick(prompt)}
                  // Stagger each chip's entrance by 80ms per index
                  style={{
                    animationDelay: `${i * 80}ms`,
                    animationFillMode: "both",
                  }}
                  className="
                    animate-slide-up text-left text-xs px-3 py-2.5 rounded-xl
                    border border-surface-border bg-surface-card
                    text-brand-sky/70 leading-snug
                    hover:border-brand-teal/50 hover:text-white hover:bg-surface-hover
                    transition-colors duration-150
                  "
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Empty state when all prompts have been used */}
            {remainingPrompts.length === 0 && (
              <p className="text-xs text-brand-sky/30 mt-2 leading-relaxed">
                You&apos;ve explored all the suggested topics! Keep asking your own questions.
              </p>
            )}
          </div>
        </div>

      </div>

      {/* ── Input bar ── */}
      <div className="flex-shrink-0">
        {/* Input bar spans the full width including behind the side panel */}
        <ChatInput
          value={input}
          onChange={setInput}
          onSubmit={handleSend}
          disabled={isThinking}
        />
      </div>
    </div>
  );
}
