import { Fragment } from "react";

const token = /(`[^`]+`|\*\*[^*]+\*\*|\[\[[^\]]+\]\])/;

/** Renders the inline markup used in data/coot/guide.ts. */
export default function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(token).map((part, i) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 1)
          return (
            <code key={i} className="code-inline">
              {part.slice(1, -1)}
            </code>
          );
        if (part.startsWith("**") && part.endsWith("**"))
          return (
            <strong key={i} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          );
        if (part.startsWith("[[") && part.endsWith("]]"))
          return (
            <kbd key={i} className="key">
              {part.slice(2, -2)}
            </kbd>
          );
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
