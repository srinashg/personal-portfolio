import Link from "next/link";
import GradientHeader from "@/components/GradientHeader";

export default function HomePage() {
  return (
    <GradientHeader
      variant="hero"
      title="Srinesh Ganesh"
      subtitle="Software Engineer building scalable backend systems, data-driven applications, and AI-powered software."
    >
      <Link
        href="/resume.pdf"
        target="_blank"
        rel="noreferrer"
        className="rounded-xl bg-zinc-900 px-8 py-3 font-semibold text-white transition hover:bg-zinc-700"
      >
        Resume
      </Link>
    </GradientHeader>
  );
}
