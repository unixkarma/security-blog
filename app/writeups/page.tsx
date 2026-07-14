import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writeups",
  description:
    "Offensive-security writeups — retired Hack The Box machines and web-exploitation notes.",
};

export default function WriteupsIndex() {
  const posts = getAllPosts();

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="font-mono text-sm accent">$ ls -la ./writeups</p>
        <h1 className="text-2xl font-bold">Writeups</h1>
        <p className="text-[var(--muted)]">
          Walkthroughs of retired Hack The Box machines and notes on web
          exploitation. Retired / released content only.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="text-[var(--muted)]">No writeups published yet.</p>
      ) : (
        <ul className="divide-y divide-[var(--border)]">
          {posts.map((post) => (
            <li key={post.slug} className="py-5">
              <Link href={`/writeups/${post.slug}`} className="group block space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-lg font-medium group-hover:accent">
                    {post.title}
                  </span>
                  {post.box && (
                    <span className="font-mono text-xs text-[var(--muted)]">
                      {post.box}
                    </span>
                  )}
                  {post.difficulty && (
                    <span className="font-mono text-xs text-[var(--muted)]">
                      [{post.difficulty}]
                    </span>
                  )}
                  {post.os && (
                    <span className="font-mono text-xs text-[var(--muted)]">
                      {post.os}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[var(--muted)]">{post.summary}</p>
                {post.date && (
                  <p className="font-mono text-xs text-[var(--muted)]">
                    {post.date}
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
