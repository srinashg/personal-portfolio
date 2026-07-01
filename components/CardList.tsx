import type { CardItem } from "@/lib/data";
import Card from "./Card";

export default function CardList({
  items,
  emptyMessage,
}: {
  items: CardItem[];
  emptyMessage?: string;
}) {
  if (items.length === 0) {
    return (
      <p className="text-zinc-500">{emptyMessage ?? "Nothing to show here yet."}</p>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {items.map((item) => (
        <Card key={item.heading} {...item} />
      ))}
    </div>
  );
}
