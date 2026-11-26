import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBioPageByHandle } from "@/lib/bio/bio-store";
import { getAppBaseUrl } from "@/lib/utils";
import { BioPageView } from "@/components/bio/bio-page-view";

interface Props {
  params: { handle: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const bio = await getBioPageByHandle(params.handle);
  const baseUrl = getAppBaseUrl();

  if (!bio) {
    return {
      title: "Bio Profile Not Found | TLink",
    };
  }

  const title = `${bio.displayName} (@${bio.handle}) | Links & Socials`;
  const description = bio.bio || `Explore links, projects, and social channels for ${bio.displayName}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${baseUrl}/bio/${bio.handle}`,
    },
    // User-generated link-in-bio pages are marked noindex by default per Google's UGC spam guidance
    robots: {
      index: false,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: `${baseUrl}/bio/${bio.handle}`,
      siteName: "TLink",
      type: "profile",
      images: bio.avatarUrl ? [{ url: bio.avatarUrl }] : undefined,
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: bio.avatarUrl ? [bio.avatarUrl] : undefined,
    },
  };
}

export default async function BioHandlePage({ params }: Props) {
  const bio = await getBioPageByHandle(params.handle);

  if (!bio) {
    notFound();
  }

  return <BioPageView bio={bio} />;
}

