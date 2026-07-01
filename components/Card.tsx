import { Quote } from "lucide-react";
import type { CardItem } from "@/lib/data";

export default function Card({ heading, subheading, description, initials, color }: CardItem) {
  return (
    <div className="rounded-2xl bg-zinc-100 p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white ${color}`}
          >
            {initials}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-zinc-900">{heading}</h3>
            <p className="mt-1 text-sm text-zinc-500">{subheading}</p>
          </div>
        </div>
        <Quote className="h-8 w-8 shrink-0 fill-indigo-600 text-indigo-600" />
      </div>
      <p className="mt-6 leading-relaxed text-zinc-600">{description}</p>
    </div>
  );
}
