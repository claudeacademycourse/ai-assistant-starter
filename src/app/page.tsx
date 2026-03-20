import Link from "next/link";
import { Sparkles, MessageCircle, Zap, Shield } from "lucide-react";

// Feature cards displayed below the hero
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
    <main className="min-h-screen bg-[#13131f] text-white">
      {/* ── Nav ── */}
      <nav className="flex items-center justify-between px-6 py-5 max-w-5xl mx-auto">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <Sparkles className="text-violet-400" size={20} />
          <span>AI Assistant</span>
        </div>
        <Link
          href="/chat"
          className="text-sm text-violet-400 hover:text-violet-300 transition-colors"
        >
          Open Chat
        </Link>
      </nav>

      {/* ── Hero ── */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-violet-950/60 border border-violet-800/50 rounded-full px-4 py-1.5 text-sm text-violet-300 mb-8">
          <Sparkles size={14} />
          Powered by smart logic
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
          Your{" "}
          <span className="gradient-text">AI Assistant</span>
        </h1>

        {/* Subtext */}
        <p className="text-lg sm:text-xl text-slate-400 max-w-xl mx-auto mb-10">
          Ask anything. Get instant help.
        </p>

        {/* CTA button */}
        <Link href="/chat">
          <button className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-3.5 rounded-xl text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-violet-900/40">
            <MessageCircle size={18} />
            Start Chatting
          </button>
        </Link>

        {/* Subtle hint below CTA */}
        <p className="mt-4 text-xs text-slate-600">No account needed. Free to use.</p>
      </section>

      {/* ── Feature Cards ── */}
      <section className="max-w-5xl mx-auto px-6 pb-28">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-surface-card border border-surface-border rounded-2xl p-6 hover:border-violet-800/50 transition-colors"
              >
                <div className="w-10 h-10 bg-violet-950/70 rounded-xl flex items-center justify-center mb-4">
                  <Icon size={20} className="text-violet-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-surface-border text-center py-8 text-xs text-slate-600">
        AI Assistant Starter &mdash; Built with Next.js &amp; Tailwind CSS
      </footer>
    </main>
  );
}
