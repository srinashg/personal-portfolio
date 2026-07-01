import type { Metadata } from "next";
import GradientHeader from "@/components/GradientHeader";
import CardList from "@/components/CardList";
import { otherWork } from "@/lib/data";

export const metadata: Metadata = {
  title: "Other Work | Srinesh Ganesh",
};

export default function OtherWorkPage() {
  return (
    <>
      <GradientHeader variant="banner" title="Other Work" />
      <section className="mx-auto max-w-5xl px-6 py-16 sm:px-10">
        <CardList items={otherWork} />
      </section>
    </>
  );
}
