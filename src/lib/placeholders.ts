/** Deterministic placeholder photos (Picsum) until real assets are added. */

export function picsumUrl(seed: string, width: number, height: number): string {
  const safe = seed.replace(/[^a-zA-Z0-9_-]/g, "-");
  return `https://picsum.photos/seed/${safe}/${width}/${height}`;
}

export function eventPosterUrl(eventId: string): string {
  return picsumUrl(`stuco-event-${eventId}`, 960, 600);
}

export function galleryPhotoUrl(id: number): string {
  return picsumUrl(`stuco-gallery-${id}`, 800, 600);
}

export function councilAvatarUrl(seed: string): string {
  return picsumUrl(`stuco-council-${seed}`, 256, 256);
}
