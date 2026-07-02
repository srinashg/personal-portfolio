import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function Chat() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Link
        href="/chat"
        aria-label="Open AI chat"
        className="group inline-flex items-center gap-3 rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/30 transition hover:-translate-y-0.5 hover:bg-zinc-700"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">AI Chat</span>
      </Link>
    </div>
  );
}