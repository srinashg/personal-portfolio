import type { Metadata } from "next";
import GradientHeader from "@/components/GradientHeader";
import Chat from "@/components/Chat";
import { aboutMe } from "@/lib/data";

export const metadata: Metadata = {
  title: "About | Srinesh Ganesh",
};

export default function AboutPage() {
  return (
    <>
      <GradientHeader variant="plain" />
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10">
        <h1 className="text-4xl font-extrabold text-zinc-900 sm:text-5xl">About Me</h1>
        <p className="mt-8 max-w-4xl leading-relaxed text-zinc-600">{aboutMe}</p>
      </section>
      <Chat />
    </>
  );
}
