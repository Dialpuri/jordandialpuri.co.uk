import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../index.css";

// Shared by every page; each page.tsx adds its own title, description,
// canonical URL and social cards (see src/metadata.ts).
export const metadata: Metadata = {
  authors: [{ name: "Jordan Dialpuri" }],
  icons: { icon: { url: "/memoji.png", type: "image/png" } },
};

export const viewport: Viewport = {
  themeColor: "#fbfaff",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Umami analytics; only reports on jordandialpuri.co.uk. */}
        <script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="ce44c54f-04ff-49e8-a211-30b74982c31c"
          data-domains="jordandialpuri.co.uk"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
