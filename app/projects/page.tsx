import type { Metadata } from "next";
import GradientHeader from "@/components/GradientHeader";
import CardList from "@/components/CardList";
import Chat from "@/components/Chat";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects | Srinesh Ganesh",
};

export default function ProjectsPage() {
  return (
    <>
      <GradientHeader variant="hero" title="Projects" />
      <section className="mx-auto max-w-5xl px-6 py-16 sm:px-10">
        <CardList items={projects} />
      </section>
      <Chat />
    </>
  );
}
