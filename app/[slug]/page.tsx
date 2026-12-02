import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGES, bySlug } from "@/lib/pages";
import { DEMOS } from "./demos";

export const dynamicParams = false;

export function generateStaticParams() {
  return PAGES.map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const page = bySlug((await params).slug);
  return page ? { title: `${page.n} · ${page.title}` } : {};
}

export default async function ExamplePage({ params }: Params) {
  const { slug } = await params;
  const Demo = DEMOS[slug];
  if (!Demo) notFound();
  return <Demo />;
}
