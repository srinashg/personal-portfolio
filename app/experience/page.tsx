import type { Metadata } from "next";
import GradientHeader from "@/components/GradientHeader";
import CardList from "@/components/CardList";
import Chat from "@/components/Chat";
import { experience } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience | Srinesh Ganesh",
};

export default function ExperiencePage() {
  return (
    <>
      <GradientHeader variant="hero" title="Professional Experience" />
      <section className="mx-auto max-w-5xl px-6 py-16 sm:px-10">
        <CardList items={experience} />
      </section>
      <Chat />
    </>
  );
}
