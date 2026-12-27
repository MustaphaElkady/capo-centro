'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';

/** A direct video file can be played in place. A YouTube, Vimeo or Drive link cannot. */
const DIRECT_FILE = /\.(mp4|m4v|webm|ogv|mov)(\?|#|$)/i;

/**
 * The guide's face, or the guide's welcome clip.
 *
 * Nothing moves until the guest taps: no autoplay, no sound, no layout shift.
 * The frame keeps a fixed shape whether there is a photo, a video, both or
 * neither, so filling a field later never reflows the page.
 */
export function GuideMedia({
  videoUrl,
  photoUrl,
  alt,
  playLabel,
  frameClassName = 'aspect-[4/5]',
}: {
  videoUrl?: string | null;
  photoUrl?: string | null;
  alt: string;
  playLabel: string;
  frameClassName?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const video = videoUrl?.trim() ?? '';
  const photo = photoUrl?.trim() ?? '';
  const isFile = DIRECT_FILE.test(video);
  const frame = `relative w-full overflow-hidden rounded-xl bg-sand-100 ${frameClassName}`;

  if (!video && !photo) return null;

  if (!video) {
    return (
      <div className={frame}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt={alt} className="h-full w-full object-cover" loading="lazy" decoding="async" />
      </div>
    );
  }

  if (playing && isFile) {
    return (
      <div className={frame}>
        <video
          src={video}
          poster={photo || undefined}
          controls
          autoPlay
          playsInline
          className="h-full w-full bg-ink object-contain"
        />
      </div>
    );
  }

  const poster = (
    <>
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt={alt} className="h-full w-full object-cover" loading="lazy" decoding="async" />
      ) : null}
      <span className="absolute inset-0 flex items-center justify-center bg-ink/30">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-brand-800 shadow-sticky">
          <Play className="ms-0.5 h-4 w-4" fill="currentColor" aria-hidden />
        </span>
      </span>
    </>
  );

  if (isFile) {
    return (
      <div className={frame}>
        <button type="button" onClick={() => setPlaying(true)} className="absolute inset-0 h-full w-full" aria-label={playLabel}>
          {poster}
        </button>
      </div>
    );
  }

  return (
    <a href={video} target="_blank" rel="noreferrer noopener" aria-label={playLabel} className={`${frame} block`}>
      {poster}
    </a>
  );
}
