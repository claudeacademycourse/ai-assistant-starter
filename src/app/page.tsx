import Link from "next/link";
import Image from "next/image";
import { Sparkles, MessageCircle, Zap, Shield } from "lucide-react";

const FEATURES = [
  {
    icon: MessageCircle,
    title: "Natural Conversation",
    description:
      "Chat just like you would with a person. Ask follow-up questions, clarify, and explore.",
  },
  {
    icon: Zap,
    title: "Instant Responses",
    description:
      "No waiting. Answers appear as soon as you hit send, keeping your flow going.",
  },
  {
    icon: Shield,
    title: "Private by Default",
    description:
      "Nothing is stored or shared. Every session starts fresh and stays local.",
  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#17191a] text-white">
      {/* ── Nav — Jet Black bar spanning full width ── */}
      <nav className="bg-[#092327] border-b border-surface-border">
        <div className="flex items-center justify-between px-6 py-5 max-w-5xl mx-auto">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <Sparkles className="text-brand-teal" size={20} />
            <span>AI Assistant</span>
          </div>
          <Link
            href="/chat"
            className="text-sm text-brand-teal hover:text-brand-sky transition-colors"
          >
            Open Chat
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-surface-card border border-surface-border rounded-full px-4 py-1.5 text-sm text-brand-sky mb-8">
          <Sparkles size={14} />
          Powered by smart logic
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
          Your{" "}
          <span className="gradient-text">AI Assistant</span>
        </h1>

        {/* Subtext */}
        <p className="text-lg sm:text-xl text-[#90C2E7]/70 max-w-xl mx-auto mb-10">
          Ask anything. Get instant help.
        </p>

        {/* CTA button */}
        <Link href="/chat">
          <button className="inline-flex items-center gap-2 bg-brand-teal hover:bg-[#00c4c0] text-[#092327] font-semibold px-8 py-3.5 rounded-xl text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#00A9A5]/20">
            <MessageCircle size={18} />
            Start Chatting
          </button>
        </Link>

        <p className="mt-4 text-xs text-[#4E8098]/60">No account needed. Free to use.</p>
      </section>

      {/* ── Feature Cards ── */}
      <section className="max-w-5xl mx-auto px-6 pb-28">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-surface-card border border-surface-border rounded-2xl p-6 hover:border-brand-teal/40 transition-colors"
              >
                <div className="w-10 h-10 bg-[#092327] rounded-xl flex items-center justify-center mb-4 border border-surface-border">
                  <Icon size={20} className="text-brand-teal" />
                </div>
                <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-brand-sky/60 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Footer — Jet Black bar spanning full width ── */}
      <footer className="bg-[#092327] border-t border-surface-border py-8">
        <div className="flex flex-col items-center gap-3">
          <p className="text-xs text-[#4E8098]/50">
            AI Assistant Starter &mdash; Built with Next.js &amp; Tailwind CSS
          </p>
          <div className="flex items-center gap-2 text-xs text-[#4E8098]/40">
            <span>Powered by</span>
            <Image
              src="/ca-logo.png"
              alt="Claude Academy"
              width={22}
              height={22}
              className="opacity-50 hover:opacity-80 transition-opacity"
            />
            <span className="text-[#90C2E7]/50 font-medium">Claude Academy</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
