import type { Metadata } from "next";
import { siteUrl, type PageHead } from "./data/pages";

/** The Next.js metadata (title, description, canonical, social cards) of a page. */
export function pageMetadata(head: PageHead): Metadata {
  const url = `${siteUrl}${head.path}`;
  const socialDescription = head.socialDescription ?? head.description;
  return {
    title: head.title,
    description: head.description,
    alternates: { canonical: url },
    openGraph: {
      type: head.openGraphType,
      siteName: "Jordan Dialpuri",
      url,
      title: head.title,
      description: socialDescription,
      images: head.image,
    },
    twitter: {
      card: head.twitterCard ?? "summary",
      title: head.title,
      description: socialDescription,
      images: head.image,
    },
  };
}
