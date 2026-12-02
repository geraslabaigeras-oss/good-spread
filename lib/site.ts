/**
 * Paste the demo video link here (YouTube, Loom, Vimeo, or a direct .mp4 such as /demo.mp4 in public/).
 * Empty = the "Watch the 90 s demo" button is hidden.
 */
export const DEMO_VIDEO = process.env.NEXT_PUBLIC_DEMO_VIDEO ?? '';

export function videoEmbed(url: string): { kind: 'file' | 'embed'; src: string } {
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{6,})/);
  if (yt) return { kind: 'embed', src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0` };
  const loom = url.match(/loom\.com\/(?:share|embed)\/([\w-]+)/);
  if (loom) return { kind: 'embed', src: `https://www.loom.com/embed/${loom[1]}?autoplay=1` };
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return { kind: 'embed', src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1` };
  return { kind: 'file', src: url };
}
