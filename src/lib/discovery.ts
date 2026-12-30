import { hymnAlbums } from "@/data/hymn-albums";
import { scriptureAlbums } from "@/data/songs/scripture/albums";
import { getSongImage } from "@/data/songs/get-song-image";
import { hymnCatalog } from "@/data/hymnals";
import type { Song } from "@/data/songs/types";

export const albums = [
  ...scriptureAlbums.map(album => ({ ...album, href: `/scripture/albums/${album.slug}` })),
  ...hymnAlbums.map(album => ({ ...album, href: `/hymns/${album.slug}` })),
];

export function recentReleases(songs: Song[], today: string) {
  const dated = songs.filter(song => song.releaseDate && song.releaseDate <= today)
    .sort((a, b) => b.releaseDate!.localeCompare(a.releaseDate!));
  const seen = new Set<string>();
  const releases = [];
  for (const song of dated) {
    const album = albums.find(item => item.slug === song.albumSlug);
    const href = album?.href ?? `/songs/${song.slug}`;
    if (seen.has(href)) continue;
    seen.add(href);
    releases.push({
      href,
      title: album?.title ?? song.title,
      image: album?.image ?? getSongImage(song),
      kind: album ? "Album" : song.collection,
      date: song.releaseDate!,
    });
    if (releases.length === 12) break;
  }
  return releases;
}

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/['’]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function searchCatalog(songs: Song[], query: string) {
  const terms = normalize(query).split(" ").filter(Boolean);
  if (!terms.length) return [];
  const matches = (text: string) => {
    const words = normalize(text).split(" ");
    return terms.every(term => words.some(word => /^\d/.test(term) ? word === term : word.startsWith(term)));
  };
  const results = albums.filter(album => matches(album.title)).map(album => ({
    title: album.title, href: album.href, detail: "Album",
  }));
  for (const song of songs) {
    const hymn = song.hymnId && hymnCatalog[song.hymnId];
    const numbers = hymn ? Object.values(hymn.numbers).map(n => `Hymn #${n}`).join(" · ") : "";
    const detail = [song.scriptureReference, numbers, song.conferenceSpeaker, song.speechSpeaker,
      song.style, song.albumTitle ?? song.collection].filter(Boolean).join(" · ");
    if (matches([song.title, detail, hymn?.title, song.conferenceTalkTitle, song.speechTitle,
      song.scriptureVolume, song.collection].join(" "))) {
      results.push({ title: song.title, href: `/songs/${song.slug}`, detail });
    }
  }
  return results;
}
