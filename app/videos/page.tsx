import type { Metadata } from "next";
import { CHANNEL_URL, videoGroups } from "@/lib/videos";

export const metadata: Metadata = {
  title: "Videos",
  description:
    "Security videos from my Spanish-language YouTube channel: networking, cryptography, Linux, real vulnerabilities and hacking stories.",
};

export default function VideosPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight">Videos</h1>
        <p className="text-[var(--muted)]">
          I also explain security on YouTube, in Spanish:{" "}
          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="accent hover:underline"
          >
            @unixkarma
          </a>
          . Networking, cryptography, Linux, real vulnerabilities and the
          stories behind well-known hacks.
        </p>
      </section>

      {videoGroups.map((group) => (
        <section key={group.title} className="space-y-3">
          <h2 className="font-mono text-sm accent">{group.title}</h2>
          <ul className="space-y-1.5">
            {group.videos.map((v) => (
              <li key={v.id}>
                <a
                  href={`https://youtu.be/${v.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--text)] text-[var(--muted)]"
                >
                  {v.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
