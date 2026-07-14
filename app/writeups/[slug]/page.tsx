import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, getPostSlugs } from "@/lib/posts";

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.summary };
}

export default async function WriteupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article className="space-y-8">
      <header className="space-y-3 border-b border-[var(--border)] pb-6">
        <Link
          href="/writeups"
          className="font-mono text-xs text-[var(--muted)] hover:text-[var(--text)]"
        >
          ← writeups
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">{post.title}</h1>
        {post.summary && (
          <p className="text-[var(--muted)]">{post.summary}</p>
        )}
        <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
          {post.box && <Meta label={post.box} />}
          {post.platform && <Meta label={post.platform} />}
          {post.difficulty && <Meta label={post.difficulty} />}
          {post.os && <Meta label={post.os} />}
          {post.date && <Meta label={post.date} />}
        </div>
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs text-[var(--muted)]"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      <div
        className="prose prose-invert max-w-none prose-pre:overflow-x-auto"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
    </article>
  );
}

function Meta({ label }: { label: string }) {
  return (
    <span className="rounded-md border border-[var(--border)] px-2.5 py-1 text-[var(--muted)]">
      {label}
    </span>
  );
}
