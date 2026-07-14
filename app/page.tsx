import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts().slice(0, 5);

  return (
    <div className="space-y-14">
      <section className="space-y-5">
        <p className="font-mono text-sm accent">$ whoami</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Nicolas Bohorquez
        </h1>
        <p className="text-lg text-[var(--muted)]">
          Software Developer &amp; Cybersecurity Specialist. I build full-stack
          web products with Django, Next.js and React — and I break things for
          fun on Hack The Box.
        </p>
        <p className="text-[var(--muted)]">
          This is where I document what I learn on the offensive-security side:
          walkthroughs of{" "}
          <span className="text-[var(--text)]">retired</span> Hack The Box
          machines, web-exploitation notes, and the methodology I use to go from
          foothold to root. Everything here is on retired or released content
          only — nothing that breaks platform rules.
        </p>
        <div className="flex flex-wrap gap-3 pt-2 font-mono text-xs">
          <span className="rounded-md border border-[var(--border)] px-3 py-1.5">
            HTB · Skilled · Lvl 36
          </span>
          <span className="rounded-md border border-[var(--border)] px-3 py-1.5">
            16 machines rooted
          </span>
          <span className="rounded-md border border-[var(--border)] px-3 py-1.5">
            22 challenges solved
          </span>
        </div>
        <div className="flex flex-wrap gap-4 pt-2 text-sm">
          <Link href="/writeups" className="accent hover:underline">
            Read the writeups →
          </Link>
          <a
            href="https://github.com/unixkarma"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--muted)] hover:text-[var(--text)]"
          >
            GitHub
          </a>
          <a
            href="mailto:bohooobo@gmail.com"
            className="text-[var(--muted)] hover:text-[var(--text)]"
          >
            Email
          </a>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-baseline justify-between">
          <h2 className="font-mono text-sm accent">$ ls ./writeups</h2>
          <Link
            href="/writeups"
            className="text-sm text-[var(--muted)] hover:text-[var(--text)]"
          >
            all →
          </Link>
        </div>
        {posts.length === 0 ? (
          <p className="text-[var(--muted)]">
            No writeups published yet — first one landing soon.
          </p>
        ) : (
          <ul className="divide-y divide-[var(--border)]">
            {posts.map((post) => (
              <li key={post.slug} className="py-4">
                <Link
                  href={`/writeups/${post.slug}`}
                  className="group block space-y-1"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-medium group-hover:accent">
                      {post.title}
                    </span>
                    {post.difficulty && (
                      <span className="font-mono text-xs text-[var(--muted)]">
                        [{post.difficulty}]
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[var(--muted)]">{post.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
