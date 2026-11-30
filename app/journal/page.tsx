import type { Metadata } from "next";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import { CATEGORIES, getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Journal: Ideas and Playbook",
  description:
    "Writing by Michael Jaurigue on applied wisdom, philosophy and hip-hop (Ideas), plus local SEO, websites and small business (Playbook).",
  alternates: { canonical: "/journal/", types: { "application/rss+xml": "/journal/feed.xml" } },
};

export default function Journal() {
  const posts = getAllPosts();
  return (
    <div className="page">
      <p className="page__kicker">The Library</p>
      <h1 className="page__title">Journal</h1>
      <p className="page__lead">Building in public: what I&apos;m learning about business, philosophy and being human.</p>
      <nav aria-label="Journal sections" className="tabs">
        <Link href="/journal/" aria-current="page">All</Link>
        {Object.entries(CATEGORIES).map(([k, c]) => <Link key={k} href={`/journal/category/${k}/`}>{c.label}</Link>)}
        <a href="/journal/feed.xml">RSS</a>
      </nav>
      <ul className="grid">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</ul>
      <p>
        Older essays live on <a href="https://medium.com/@jaurigue.michael">Medium</a>.
      </p>
    </div>
  );
}
