'use client';

import { useEffect, useRef } from 'react';
import Hls from 'hls.js';
import Markdown from 'react-markdown';
import { ExternalLink } from 'lucide-react';
import { useLang } from '@/contexts/app-context';

/** Devuelve la URL solo si es http/https; cualquier otro esquema (javascript:, data:…) se descarta. */
export function safeHttpUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  try {
    const u = new URL(raw);
    return u.protocol === 'http:' || u.protocol === 'https:' ? u.href : null;
  } catch {
    return null;
  }
}

function HlsPlayer({ src, onEnded }: { src: string; onEnded: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!/\.m3u8(\?|$)/i.test(src) || video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src; // mp4 directo o HLS nativo (Safari)
      return;
    }
    if (!Hls.isSupported()) return;
    const hls = new Hls();
    hls.loadSource(src);
    hls.attachMedia(video);
    return () => hls.destroy();
  }, [src]);

  return <video ref={ref} controls onEnded={onEnded} className="aspect-video w-full rounded-lg bg-black" />;
}

/**
 * Texto de un ítem (`body_markdown`). Sin `rehype-raw`: el HTML crudo se muestra como texto.
 * `defaultUrlTransform` de react-markdown descarta `javascript:` y otros esquemas peligrosos.
 */
function MarkdownBody({ source }: { source: string }) {
  return (
    <div className="ux-md">
      <Markdown
        components={{
          a:   ({ node: _n, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer" />,
          img: ({ node: _n, alt, ...props }) => <img {...props} alt={alt ?? ''} loading="lazy" />,
        }}
      >
        {source}
      </Markdown>
    </div>
  );
}

export default function ContentViewer({
  type, url, markdown, onEnded,
}: { type: string; url?: string | null; markdown?: string | null; onEnded: () => void }) {
  const { t } = useLang();
  if (markdown && type !== 'video') return <MarkdownBody source={markdown} />;
  const safe = safeHttpUrl(url);
  if (!safe) return <p className="text-xs text-[var(--muted)]">{t('viewer.no_content')}</p>;

  if (type === 'video') return <HlsPlayer src={safe} onEnded={onEnded} />;

  return (
    <a href={safe} target="_blank" rel="noopener noreferrer"
       className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:underline dark:text-brand-400">
      <ExternalLink className="h-4 w-4" />
      {type === 'document' ? t('viewer.open_document') : t('viewer.open_link')}
    </a>
  );
}
