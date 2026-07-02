import Link from "next/link";
import GradientHeader from "@/components/GradientHeader";
import Chat from "@/components/Chat";

export default function HomePage() {
  return (
    <>
      <div className="flex min-h-full flex-col bg-zinc-200">
        <GradientHeader
          variant="hero"
          title="Srinesh Ganesh"
          subtitle="Building scalable backend systems, data-driven applications, and AI-powered software."
        >
          <Link
            href="/Srinesh_Ganesh_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-zinc-900 px-8 py-3 font-semibold text-white transition hover:bg-zinc-700"
          >
            Resume
          </Link>
        </GradientHeader>
        <div className="flex-1" aria-hidden="true" />
      </div>
      <Chat />
    </>
  );
}
