import { connection } from "next/server";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import StreamingLinks from "@/components/StreamingLinks";
import PlayAll from "@/components/PlayAll";
import { buildListeningQueue } from "@/lib/listening";
import { scriptureCollections } from "@/data/scripture-collections";
import { scriptureAlbums, formatAlbumDate } from "@/data/songs/scripture/albums";
import styles from "../../[slug]/page.module.css";

export default async function ScriptureAlbumPage({
  params,
}: {
  params: Promise<{ album: string }>;
}) {
  await connection();
  const { album: slug } = await params;
  const album = scriptureAlbums.find(item => item.slug === slug);
  const volume = scriptureCollections.find(item => item.title === album?.volume);
  if (!album || !volume) notFound();

  const queue = buildListeningQueue(album.tracks);
  return (
    <main className={styles.page}>
      <SiteHeader />
      <section className={styles.catalog}>
        <Link href={`/scripture/${volume.slug}`}>&larr; {volume.title}</Link>
        <header className={styles.album}>
          <Image src={album.image} alt="" width={360} height={360} preload />
          <div>
            <p className="eyebrow">Album {album.seriesNumber} of {album.seriesSize}</p>
            <h1>{album.title}</h1>
            <p>Release date <time dateTime={album.releaseDate}>{formatAlbumDate(album.releaseDate)}</time></p>
            {album.links.length > 0 && <StreamingLinks links={album.links} label="Listen to the album" />}
            {queue.tracks.length > 0 && <PlayAll title={album.title} queue={queue} />}
            {!album.links.length && (
              <strong>Album streaming links coming soon</strong>
            )}
          </div>
        </header>
        <h2>{album.tracks.length} tracks</h2>
        <ol className={styles.tracks}>
          {album.tracks.map((track, index) => (
            <li key={track.slug}>
              <Link href={`/songs/${track.slug}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <Image src={track.image!} alt="" width={160} height={90} />
                <div>
                  <strong>{track.title}</strong>
                  <span>{track.scriptureReference}</span>
                  {queue.tracks.some(item => item.slug === track.slug) && (
                    <span>Watch lyric video &rarr;</span>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <SiteFooter />
    </main>
  );
}
