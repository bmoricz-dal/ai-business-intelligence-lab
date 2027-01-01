import { DocumentLanguage } from "./document-language";
import type { Metadata } from "next";
import { EditorialExperience } from "./editorial-experience";
import "./globals.css";

const title = "DAL Data & AI Lab | UK SME AI Adoption Intelligence";
const description =
  "Decision-ready intelligence on how UK SMEs use, integrate and govern AI, with sector evidence and practical implementation labs.";

export async function generateMetadata(): Promise<Metadata> {
  // Public metadata must not depend on client-supplied forwarding headers.
  const metadataBase = new URL("https://dal-data-ai-lab.moricz-labs.workers.dev/");
  const imageUrl = new URL("/og.png", metadataBase).href;

  return {
    metadataBase,
    title,
    description,
    openGraph: {
      type: "website",
      title,
      description,
      images: imageUrl
        ? [{ url: imageUrl, width: 1662, height: 946, alt: "DAL Data & AI Lab — UK SME AI Adoption Intelligence" }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageUrl ? [imageUrl] : [],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <DocumentLanguage>
      <head>
        {/* Keep the browser request on this origin. Metadata icons resolve against production metadataBase. */}
        <link rel="icon" href="/dal-mark.png" type="image/png" sizes="128x128" />
      </head>
      <body>
        <EditorialExperience />
        {children}
      </body>
    </DocumentLanguage>
  );
}
