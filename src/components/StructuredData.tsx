/** A page's schema.org JSON-LD, as recommended by the Next.js docs. */
export default function StructuredData({
  data,
}: {
  data: Record<string, unknown>;
}) {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" stops any string in the data from closing the tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
