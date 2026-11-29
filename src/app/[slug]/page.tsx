import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageContent from "@/components/PageContent";
import { getAllSlugs, getPageData } from "@/lib/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageData(slug);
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

export default async function InnerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getPageData(slug);
  if (!page) notFound();
  return <PageContent html={page.html} bodyClass={page.bodyClass} />;
}
