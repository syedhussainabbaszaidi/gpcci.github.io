import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageContent from "@/components/PageContent";
import { getPageData } from "@/lib/pages";

export function generateMetadata(): Metadata {
  const page = getPageData("index");
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    openGraph: {
      type: "website",
      title: page.title,
      description: page.description,
      images: page.ogImage ? [page.ogImage] : undefined,
    },
  };
}

export default function HomePage() {
  const page = getPageData("index");
  if (!page) notFound();
  return <PageContent html={page.html} bodyClass={page.bodyClass} />;
}
