import type { ReactNode } from "react";
import CootTabs from "./CootTabs";

/** The page switcher, title and lede at the top of each Coot page, as on /presentations/. */
export default function PageHeader({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-line pb-6">
      <CootTabs />
      <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
        {title}
      </h1>
      <div className="max-w-[68ch]">{children}</div>
    </div>
  );
}
