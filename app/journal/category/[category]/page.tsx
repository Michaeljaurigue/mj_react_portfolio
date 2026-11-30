import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostCard from "@/components/PostCard";
import { CATEGORIES, getAllPosts, type Category } from "@/lib/posts";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(CATEGORIES).map((category) => ({ category }));
}

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const c = CATEGORIES[category as Category];
  if (!c) return {};
  return {
    title: `${c.label}: Journal`,
    description: `${c.text} Writing by Michael Jaurigue.`,
    alternates: { canonical: `/journal/category/${category}/` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const c = CATEGORIES[category as Category];
  if (!c) notFound();
  const posts = getAllPosts().filter((p) => p.category === category);
  return (
    <div className="page">
      <p className="page__kicker"><Link href="/journal/">Journal</Link> · {c.label}</p>
      <h1 className="page__title">{c.label}</h1>
      <p className="page__lead">{c.text}</p>
      <nav aria-label="Journal sections" className="tabs">
        <Link href="/journal/">All</Link>
        {Object.entries(CATEGORIES).map(([k, cat]) => (
          <Link key={k} href={`/journal/category/${k}/`} aria-current={k === category ? "page" : undefined}>{cat.label}</Link>
        ))}
      </nav>
      {posts.length ? <ul className="grid">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</ul> : <p>First post coming soon.</p>}
    </div>
  );
}
