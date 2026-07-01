import type { ReactNode } from "react";
import Navbar from "./Navbar";

type GradientHeaderProps = {
  variant: "hero" | "banner" | "plain";
  title?: string;
  subtitle?: string;
  children?: ReactNode;
};

const gradientByVariant: Record<GradientHeaderProps["variant"], string> = {
  hero: "bg-[linear-gradient(to_bottom,#2600e6_0%,#000000_22%,#000000_52%,#71717a_78%,#ffffff_100%)] pb-28",
  banner:
    "bg-[linear-gradient(to_bottom,#2600e6_0%,#000000_28%,#000000_88%,#f4f4f5_100%)] pb-14",
  plain: "bg-[linear-gradient(to_bottom,#2600e6_0%,#000000_100%)] pb-8",
};

export default function GradientHeader({
  variant,
  title,
  subtitle,
  children,
}: GradientHeaderProps) {
  return (
    <header className={gradientByVariant[variant]}>
      <Navbar />

      {variant === "hero" && title && (
        <div className="mx-auto mt-20 max-w-4xl px-6 text-center sm:px-10">
          <h1 className="text-5xl font-extrabold text-white sm:text-7xl">{title}</h1>
          {subtitle && (
            <p className="mx-auto mt-8 max-w-2xl text-lg text-slate-300 sm:text-xl">
              {subtitle}
            </p>
          )}
          {children && <div className="mt-10 flex justify-center">{children}</div>}
        </div>
      )}

      {variant === "banner" && title && (
        <div className="mx-auto mt-16 max-w-7xl px-6 sm:px-10">
          <h1 className="text-4xl font-extrabold text-white sm:text-6xl">{title}</h1>
        </div>
      )}
    </header>
  );
}
