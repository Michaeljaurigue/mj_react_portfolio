import Link from "next/link";
import { CATEGORIES, formatDate, type Post } from "@/lib/posts";

export default function PostCard({ post }: { post: Post }) {
  return (
    <li className="pbox card">
      <Link href={`/journal/${post.slug}/`} className="card__media">
        <img className="card__img" src={post.featuredImage} alt={post.featuredAlt} width={1200} height={630} loading="lazy" decoding="async" />
      </Link>
      <div className="card__body">
        <p className="card__tags">
          <Link href={`/journal/category/${post.category}/`}>{CATEGORIES[post.category].label}</Link> · {post.readingMinutes} min read
        </p>
        <h3><Link href={`/journal/${post.slug}/`}>{post.title}</Link></h3>
        <p>{post.description}</p>
        <p className="card__date"><time dateTime={post.date}>{formatDate(post.date)}</time></p>
      </div>
    </li>
  );
}
