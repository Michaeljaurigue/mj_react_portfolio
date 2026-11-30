import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostCard from "@/components/PostCard";
import { CATEGORIES, formatDate, getAllPosts, getPost } from "@/lib/posts";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/journal/${post.slug}/` },
    keywords: post.tags,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${SITE.url}/journal/${post.slug}/`,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [SITE.url],
      images: [{ url: post.featuredImage, width: 1200, height: 630, alt: post.featuredAlt }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [post.featuredImage] },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const cat = CATEGORIES[post.category];
  const more = getAllPosts().filter((p) => p.slug !== post.slug).slice(0, 2);
  const url = `${SITE.url}/journal/${post.slug}/`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      image: `${SITE.url}${post.featuredImage}`,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      mainEntityOfPage: url,
      url,
      articleSection: cat.label,
      keywords: post.tags.join(", "),
      author: { "@type": "Person", name: SITE.name, url: SITE.url },
      publisher: { "@type": "Person", name: SITE.name, url: SITE.url },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Journal", item: `${SITE.url}/journal/` },
        { "@type": "ListItem", position: 2, name: cat.label, item: `${SITE.url}/journal/category/${post.category}/` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <article className="page post">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="page__kicker">
        <Link href="/journal/">Journal</Link> › <Link href={`/journal/category/${post.category}/`}>{cat.label}</Link>
      </nav>
      <div className="scroll post__scroll">
        <p className="post__meta">{cat.label} · {post.readingMinutes} min read</p>
        <h1 className="post__title">{post.title}</h1>
        <p className="post__byline">
          By <Link href="/about/">Michael Jaurigue</Link> · <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.updated && <> · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></>}
        </p>
        <img className="post__image" src={post.featuredImage} alt={post.featuredAlt} width={1200} height={630} fetchPriority="high" />
        <div className="post__body" dangerouslySetInnerHTML={{ __html: post.html }} />
        <p className="post__end">
          <Link href="/contact/">Tell me what you think ▶</Link>
        </p>
      </div>
      {more.length > 0 && (
        <>
          <h2 className="section-title">More quests</h2>
          <ul className="grid">{more.map((p) => <PostCard key={p.slug} post={p} />)}</ul>
        </>
      )}
    </article>
  );
}
