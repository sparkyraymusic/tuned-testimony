import { connection } from "next/server";
import { formatAlbumDate } from "@/data/songs/scripture/albums";
import SongVideo from "@/components/SongVideo";
import { availableLinks, getSongVideo } from "@/data/songs/get-song-video";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./page.module.css";
import { songs } from "@/data/songs";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import StreamingLinks from "@/components/StreamingLinks";
import { hymnAlbums } from "@/data/hymn-albums";
import { getSongImage } from "@/data/songs/get-song-image";

type SongPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function SongPage({ params }: SongPageProps) {
  await connection();
  const { slug } = await params;

  const song = songs.find((item) => item.slug === slug);

  if (!song) {
    notFound();
  }

  const album = hymnAlbums.find(
    (item) => item.slug === song.albumSlug
  );

  const albumHref = song.collection === "Scripture"
    ? `/scripture/albums/${song.albumSlug}`
    : `/hymns/${song.albumSlug}`;
  const image = getSongImage(song, album?.image);
  const links = availableLinks(song.links);
  const scripture = song.collection === "Scripture" && song.albumSlug
    ? links.find(link => link.name === "Scripture")
    : undefined;
  const listeningLinks = links.filter(link => link !== scripture);
  const video = getSongVideo(links);
  const isSpeech = song.collection === "Speeches Songified";
  const displayTitle = isSpeech
    ? song.title.replace(/\s*\(Speeches Songified\)\s*$/i, "")
    : song.title;

  return (
    <main className={[styles.page, song.collection === "Speeches Songified" ? styles.speeches : song.collection === "Scripture" ? styles.scripture : song.collection === "Conference" ? styles.conference : song.collection === "Originals" ? styles.originals : song.collection === "International" ? styles.international : song.collection === "Kids" ? styles.kids : ""].join(" ")}>
      <SiteHeader />
			<section className={styles.hero}>
				<div className={styles.heroGrid}>
      {video ? (
        <SongVideo
          key={video.id}
          video={video}
          title={song.title}
          artwork={image}
          slug={song.slug}
          style={song.style}
          preferArtwork={song.releaseType === "Album Track" && Boolean(song.image)}
        />
      ) : image && (
        <div className={styles.heroImage}>
          <Image
            src={image}
            alt={`${song.title} artwork`}
            width={1600}
            height={900}
            sizes="(max-width: 800px) calc(100vw - 40px), (max-width: 1264px) calc(50vw - 64px), 560px"
            priority
          />
        </div>
      )}

          <div className={styles.heroContent}>
            <p className="eyebrow">{song.collection} Collection</p>

            <h1>{displayTitle}</h1>

            <p className={styles.style}>{isSpeech ? "Speeches Songified" : song.style}</p>

            <p className={styles.description}>
              {scripture ? (
                <a href={scripture.url} target="_blank" rel="noopener noreferrer" className="underline">
                  {song.scriptureReference}
                </a>
              ) : song.description}
            </p>
            {song.collection === "Speeches Songified" && (
              <dl className={styles.speechMeta}>
                <div><dt>Speaker</dt><dd>{song.speechSpeaker}</dd></div>
                <div><dt>Forum</dt><dd>{song.speechForum}</dd></div>
                <div><dt>Talk</dt><dd>{song.speechTitle}</dd></div>
                {song.speechDate && <div><dt>Talk date</dt><dd><time dateTime={song.speechDate}>{new Date(song.speechDate + "T00:00:00Z").toLocaleDateString("en-US", {month: "long", day: "numeric", year: "numeric", timeZone: "UTC"})}</time></dd></div>}
                {song.releaseDate && <div><dt>Song released</dt><dd><time dateTime={song.releaseDate}>{new Date(song.releaseDate + "T00:00:00Z").toLocaleDateString("en-US", {month: "long", day: "numeric", year: "numeric", timeZone: "UTC"})}</time></dd></div>}
              </dl>
            )}

          {song.albumSlug && song.albumTitle && (
            <div className={styles.meta}>
              <span>From the album</span>
              <Link href={albumHref}>
                {song.albumTitle}
              </Link>
            </div>
          )}
            {listeningLinks.length ? (
              <StreamingLinks links={listeningLinks} label="Listen & Watch" />
            ) : song.releaseDate && (
              <p>Release date <time dateTime={song.releaseDate}>{formatAlbumDate(song.releaseDate)}</time> ? Listening links coming soon</p>
            )}
						<div className={styles.actions}>
            {song.albumSlug && song.albumTitle && (
              <Link
                className="button button-secondary"
                href={albumHref}
              >
                {song.collection === "Scripture" ? "View track list" : `Back to ${song.albumTitle}`}
              </Link>
            )}
              {song.collection === "Speeches Songified" && <Link className="button button-secondary" href="/speeches-songified">Back to Speeches Songified</Link>}
              <Link className="button button-secondary" href="/">
                  Home
              </Link>
						</div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
