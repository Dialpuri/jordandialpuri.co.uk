import type { ReactNode } from "react";
import CootTabs from "./CootTabs";

/** The page switcher, title and lede at the top of each Coot page, as on /presentations/. */
export default function PageHeader({
  title,
  aside,
  children,
}: {
  title: string;
  /** Shown top right, level with the page switcher. */
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-line pb-6">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <CootTabs />
        {aside}
      </div>
      <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
        {title}
      </h1>
      <div>{children}</div>
    </div>
  );
}
