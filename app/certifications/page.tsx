import type { Metadata } from "next";
import GradientHeader from "@/components/GradientHeader";
import CardList from "@/components/CardList";
import Chat from "@/components/Chat";
import { certifications } from "@/lib/data";

export const metadata: Metadata = {
  title: "Certifications | Srinesh Ganesh",
};

export default function CertificationsPage() {
  return (
    <>
      <GradientHeader variant="hero" title="Certifications" />
      <section className="mx-auto max-w-5xl px-6 py-16 sm:px-10">
        <CardList
          items={certifications}
          emptyMessage="Certifications coming soon. Add entries to lib/data.ts to populate this page."
        />
      </section>
      <Chat />
    </>
  );
}
