"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Sparkles, ArrowLeft } from "lucide-react";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { TypingIndicator } from "@/components/chat/TypingIndicator";
import { ChatInput } from "@/components/chat/ChatInput";
import {
  getFakeAIResponse,
  createMessageId,
  type Message,
} from "@/lib/fake-ai";

// The opening message displayed when the chat loads
const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm your AI assistant. Ask me anything — how to do something, what a concept means, ideas to explore, or code questions. I'm here to help.",
  timestamp: Date.now(),
};

// Suggested prompts shown before the user has typed anything
const SUGGESTED_PROMPTS = [
  "How does useEffect work in React?",
  "What is the difference between null and undefined?",
  "Explain async/await in simple terms",
  "How do I centre a div in CSS?",
];

export default function ChatPage() {
  // All messages in the conversation (starts with the welcome message)
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  // What the user has typed in the input box
  const [input, setInput] = useState("");
  // True while waiting for the "AI" to respond
  const [isThinking, setIsThinking] = useState(false);

  // Ref to the bottom of the messages list, so we can auto-scroll there
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll whenever messages update or the thinking state changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  async function handleSend() {
    const trimmed = input.trim();
    if (!trimmed || isThinking) return;

    // Add the user's message to the chat immediately
    const userMessage: Message = {
      id: createMessageId(),
      role: "user",
      content: trimmed,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsThinking(true);

    // Get the fake AI response (includes a simulated delay)
    const responseText = await getFakeAIResponse(trimmed);

    // Add the assistant's reply to the chat
    const assistantMessage: Message = {
      id: createMessageId(),
      role: "assistant",
      content: responseText,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, assistantMessage]);
    setIsThinking(false);
  }

  // When a suggested prompt chip is clicked, fill it in and send immediately
  function handleSuggestedPrompt(prompt: string) {
    setInput(prompt);
    // Small delay so the input visually updates before sending
    setTimeout(() => {
      const userMessage: Message = {
        id: createMessageId(),
        role: "user",
        content: prompt,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, userMessage]);
      setIsThinking(true);

      getFakeAIResponse(prompt).then((responseText) => {
        const assistantMessage: Message = {
          id: createMessageId(),
          role: "assistant",
          content: responseText,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setIsThinking(false);
        setInput("");
      });
    }, 80);
  }

  // Show suggested prompts only when the user hasn't typed anything yet
  const showSuggestions = messages.length === 1 && !isThinking;

  return (
    <div className="flex flex-col h-screen bg-[#13131f]">
      {/* ── Header ── */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-surface-border bg-surface-DEFAULT/80 backdrop-blur-sm">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
          Back
        </Link>

        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Sparkles size={16} className="text-violet-400" />
          AI Assistant
        </div>

        {/* Online status indicator */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <span className="w-2 h-2 bg-emerald-500 rounded-full inline-block" />
          Online
        </div>
      </header>

      {/* ── Messages area ── */}
      <div className="flex-1 overflow-y-auto chat-scroll px-4 py-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          {/* Render each message */}
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}

          {/* Show typing indicator while AI is thinking */}
          {isThinking && <TypingIndicator />}

          {/* Suggested prompt chips (only when chat just started) */}
          {showSuggestions && (
            <div className="mt-2 animate-fade-in">
              <p className="text-xs text-slate-500 mb-3 text-center">
                Try a suggested question:
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSuggestedPrompt(prompt)}
                    className="
                      text-xs px-3 py-2 rounded-xl border border-surface-border
                      bg-surface-card text-slate-300 hover:border-violet-700
                      hover:text-white transition-all duration-150
                    "
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Invisible element at the bottom — scroll target */}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* ── Input bar ── */}
      <div className="max-w-2xl w-full mx-auto">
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
