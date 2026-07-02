"use client";

import { useMemo, useState } from "react";
import GradientHeader from "@/components/GradientHeader";
import Chat from "@/components/Chat";

type ChatRole = "user" | "assistant";

type ChatMessage = {
  id: number;
  role: ChatRole;
  content: string;
};

function generateReply(message: string): string {
  const lower = message.toLowerCase();

  if (lower.includes("project")) {
    return "You can explore featured builds on the Projects page. Ask me if you want backend, AI, or data-focused highlights.";
  }

  if (lower.includes("experience") || lower.includes("work")) {
    return "The Experience page summarizes professional roles and impact. I can also give a quick role-by-role summary if you want.";
  }

  if (lower.includes("contact") || lower.includes("email") || lower.includes("phone")) {
    return "You can reach out through email, phone, or LinkedIn from the navigation area. I can also suggest a short intro message.";
  }

  return "Thanks for the question. I can help you navigate this portfolio, summarize sections, and suggest what to read next based on your interests.";
}

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Hi, I am the portfolio AI assistant. Ask me about projects, experience, certifications, or how to contact Srinesh.",
    },
  ]);

  const nextId = useMemo(() => messages.length + 1, [messages.length]);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = input.trim();
    if (!trimmed) {
      return;
    }

    const userMessage: ChatMessage = {
      id: nextId,
      role: "user",
      content: trimmed,
    };

    const assistantMessage: ChatMessage = {
      id: nextId + 1,
      role: "assistant",
      content: generateReply(trimmed),
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput("");
  }

  return (
    <>
      <GradientHeader variant="hero" title="AI Chat" subtitle="Ask anything about this portfolio!" />
      <section className="mx-auto max-w-4xl px-6 py-12 sm:px-10">
        <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="max-h-[60vh] space-y-3 overflow-y-auto pr-1">
            {messages.map((message) => (
              <div
                key={message.id}
                className={
                  message.role === "user"
                    ? "ml-auto max-w-[85%] rounded-2xl bg-emerald-200 px-4 py-3 text-sm text-zinc-900"
                    : "max-w-[85%] rounded-2xl bg-zinc-100 px-4 py-3 text-sm text-zinc-800"
                }
              >
                {message.content}
              </div>
            ))}
          </div>
          <form onSubmit={onSubmit} className="mt-4 flex items-center gap-3">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about projects, work, or contact details..."
              className="h-11 flex-1 rounded-xl border border-zinc-200 bg-white px-4 text-sm outline-none ring-emerald-300 transition placeholder:text-zinc-400 focus:ring-2"
            />
            <button
              type="submit"
              className="h-11 rounded-xl bg-zinc-900 px-5 text-sm font-semibold text-white transition hover:bg-zinc-700"
            >
              Send
            </button>
          </form>
        </div>
      </section>
      <Chat />
    </>
  );
}