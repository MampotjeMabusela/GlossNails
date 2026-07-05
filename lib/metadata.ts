import { Metadata } from "next";
import { BUSINESS } from "@/lib/constants/business";

interface PageMetaOptions {
  title: string;
  description?: string;
  path?: string;
}

export function createPageMetadata({
  title,
  description,
  path = "",
}: PageMetaOptions): Metadata {
  const fullTitle = `${title} | ${BUSINESS.name}`;
  const desc =
    description ??
    `${BUSINESS.tagline} Visit us at ${BUSINESS.address.full}.`;

  return {
    title: fullTitle,
    description: desc,
    openGraph: {
      title: fullTitle,
      description: desc,
      url: path ? `/${path.replace(/^\//, "")}` : "/",
      siteName: BUSINESS.name,
      locale: "en_ZA",
      type: "website",
      images: [
        {
          url: "/images/og-placeholder.jpg",
          width: 1200,
          height: 630,
          alt: `${BUSINESS.name} — Nail Salon`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
    },
  };
}
