import { connection } from "next/server";
import Image from "next/image";
import { scriptureAlbums, formatAlbumDate } from "@/data/songs/scripture/albums";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { songs } from "@/data/songs";
import { scriptureCollections } from "@/data/scripture-collections";
import styles from "./page.module.css";
import PlayAll from "@/components/PlayAll";
import { buildListeningQueue } from "@/lib/listening";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const volumeNames: Record<string, string> = {
  "old-testament": "Old Testament",
  "new-testament": "New Testament",
  "book-of-mormon": "Book of Mormon",
  "doctrine-and-covenants": "Doctrine & Covenants",
  "pearl-of-great-price": "Pearl of Great Price",
};

export default async function ScriptureCollectionPage({
  params,
}: PageProps) {
  await connection();
  const { slug } = await params;

  const collection = scriptureCollections.find(
    (item) => item.slug === slug,
  );

  const scriptureVolume = volumeNames[slug];

  if (!collection || !scriptureVolume) {
    notFound();
  }

  const collectionSongs = songs.filter(
    (song) =>
      song.collection === "Scripture" &&
      song.scriptureVolume === scriptureVolume,
  );

  const albums = scriptureAlbums.filter(album => album.volume === scriptureVolume);
  const queue = buildListeningQueue(collectionSongs);

  const books = Array.from(
    new Set(
      collectionSongs
        .map((song) => song.scriptureBook)
        .filter((book): book is string => Boolean(book)),
    ),
  );

  return (
    <main className={styles.page}>
      <SiteHeader />
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className="eyebrow">Scripture Collection</p>
          <h1>{collection.title}</h1>
          {queue.tracks.length > 0 && <PlayAll title={collection.title} queue={queue} />}
          <p>{collection.subtitle}</p>

          <Link className="button button-secondary" href="/scripture">
            Back to Scripture
          </Link>
        </div>
      </section>
      <section className={styles.catalog}>
        {albums.map(album => (
          <Link key={album.slug} className={styles.album} href={`/scripture/albums/${album.slug}`}>
            <Image src={album.image} alt="" width={240} height={240} />
            <div>
              <p className="eyebrow">Album {album.seriesNumber} of {album.seriesSize}</p>
              <h2>{album.title}</h2>
              <p>{formatAlbumDate(album.releaseDate)} &middot; {album.tracks.length} tracks</p>
              <strong>View album &rarr;</strong>
            </div>
          </Link>
        ))}
        {albums.length > 0 && <h2>Browse by book</h2>}
        {books.length > 0 ? (
          books.map((book) => {
            const bookSongs = collectionSongs.filter(
              (song) => song.scriptureBook === book,
            );
            const bookQueue = buildListeningQueue(bookSongs);
            return (
              <details key={book} className={styles.bookSection} name="scripture-book">
                <summary className={styles.bookHeading}>
                  <h2>{book}</h2>
                  <span className={styles.bookCount}>
                    {bookSongs.length} {bookSongs.length === 1 ? "song" : "songs"}
                  </span>
                  <span className={styles.chevron} aria-hidden="true" />
                </summary>
                {bookQueue.tracks.length > 0 && <PlayAll title={`${collection.title} · ${book}`} queue={bookQueue} />}

                <div className={styles.songList}>
                  {bookSongs.map((song) => (
                    <Link
                      key={song.slug}
                      href={`/songs/${song.slug}`}
                      className={styles.songRow}
                    >
                      <div>
                        <span className={styles.reference}>
                          {song.scriptureReference}
                        </span>

                        <h3>{song.title}</h3>
                      </div>

                      <span className={styles.arrow}>→</span>
                    </Link>
                  ))}
                </div>
              </details>
            );
          })
        ) : (
          <div className={styles.empty}>
            <h2>Songs coming soon</h2>
            <p>
              Scripture Songs from {collection.title} will be added here.
            </p>
          </div>
        )}
      </section>

      <SiteFooter />
    </main>
  );
}
