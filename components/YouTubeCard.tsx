"use client";

import Image from "next/image";
import { useState } from "react";
import type { Video } from "@/lib/videos";

// Shows the thumbnail first and only loads the YouTube player when clicked,
// so a page with 40+ videos stays fast.
export default function YouTubeCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="space-y-2">
      <div className="relative aspect-video overflow-hidden rounded-lg border border-[var(--border)] bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play: ${video.title}`}
            className="group absolute inset-0 h-full w-full cursor-pointer"
          >
            <Image
              src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
              alt=""
              fill
              sizes="(min-width: 640px) 360px, 100vw"
              className="object-cover opacity-90 transition group-hover:opacity-100"
            />
            <span className="absolute left-1/2 top-1/2 flex h-12 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-red-600 transition group-hover:bg-red-500">
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-white" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption className="text-sm leading-snug">
        <a
          href={`https://youtu.be/${video.id}`}
          target="_blank"
          rel="noreferrer"
          className="text-[var(--muted)] hover:text-[var(--text)]"
        >
          {video.title}
        </a>
      </figcaption>
    </figure>
  );
}
