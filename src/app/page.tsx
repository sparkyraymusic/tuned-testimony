import Image from "next/image";
import Link from "next/link";
import {
  FaYoutube,
  FaSpotify,
  FaApple,
  FaAmazon,
} from "react-icons/fa";
import { SiYoutubemusic, SiTidal, SiIheartradio, SiDeezer } from "react-icons/si"
import styles from "./page.module.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

import { connection } from "next/server";
import Carousel from "@/components/Carousel";
import PlayButton from "@/components/PlayButton";
import { collections } from "@/data/collections";
import { songs } from "@/data/songs";
import { scriptureAlbums, formatAlbumDate } from "@/data/songs/scripture/albums";
import { getSongImage } from "@/data/songs/get-song-image";
import { buildListeningQueue } from "@/lib/listening";
import { recentReleases } from "@/lib/discovery";

const featuredSlugs = [
  "joseph-smiths-first-prayer-pop-rock",
  "isaiah-53-3-5-with-his-stripes-we-are-healed",
  "jeffrey-r-holland-lord-i-believe",
  "the-mormon-mafia",
];

const platforms = [
  { name: "YouTube", action: "Subscribe", url: "https://www.youtube.com/@TunedTestimony?sub_confirmation=1", icon: FaYoutube, },
  { name: "Spotify", action: "Follow", url: "https://open.spotify.com/artist/3tR9srCtThH37vZO1C8GEF", icon: FaSpotify, },
  { name: "Apple Music", action: "Favorite", url: "https://music.apple.com/us/artist/tuned-testimony/6772563383", icon: FaApple, },
  { name: "YouTube Music", action: "Subscribe", url: "https://music.youtube.com/@TunedTestimony", icon: SiYoutubemusic, },
  { name: "Amazon Music", action: "Listen", url: "https://music.amazon.com/artists/B0H2SK8KCY/tuned-testimony", icon: FaAmazon, },
  { name: "Tidal", action: "Listen", url: "https://tidal.com/artist/80089012/u", icon: SiTidal, },
  { name: "iHeart", action: "Listen", url: "https://www.iheart.com/artist/tuned-testimony-50854934", icon: SiIheartradio, },
  { name: "Deezer", action: "Listen", url: "https://www.deezer.com/us/artist/392799821", icon: SiDeezer, },
];

export default async function Home() {
  await connection();
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Denver" }).format(new Date());
  const recent = recentReleases(songs, today);
  const album = scriptureAlbums.find(item => item.slug === "the-gospels")!;
  const picks = featuredSlugs.flatMap(slug => songs.filter(song => song.slug === slug));
  const featured = [
    {
      title: album.title, image: album.image, href: `/scripture/albums/${album.slug}`,
      category: album.releaseDate > today ? "Upcoming album" : "Scripture Mastery",
      detail: `${formatAlbumDate(album.releaseDate)} · ${album.tracks.length} tracks`,
      action: "Explore album",
    },
    ...picks.map(song => ({
      title: song.title, image: getSongImage(song), href: `/songs/${song.slug}`,
      category: song.collection, detail: song.scriptureReference ?? song.conferenceSpeaker ?? song.style,
      action: "Explore song",
    })),
  ];
  const library = buildListeningQueue(songs).tracks;
  const featuredTracks = buildListeningQueue([...album.tracks, ...picks]).tracks;
  return (
    <main className={styles.home}>
      <SiteHeader />
      <section className={styles.hero}>
        <div>
          <Image className={styles.heroLogo} src="/brand/wordmark.webp" alt=""
            width={1440} height={480} sizes="(max-width: 534px) 90vw, 480px" preload />
          <h1 className={styles.accessibleTitle}>Tuned Testimony</h1>
          <p className={styles.tagline}>Cherished Words. Fresh Take.</p>
          <p className={styles.heroDescription}>Discover hymns, scripture songs, and original music that strengthen faith in Jesus Christ.</p>
          <div className={styles.heroActions}>
            <PlayButton tracks={featuredTracks} title="Featured Music" label="Play Featured" />
            <PlayButton tracks={library} title="All Music" label="Shuffle Music" shuffle />
            <a href="#music">Explore Collections ↓</a>
          </div>
        </div>
      </section>

      <section className={styles.section} id="featured" aria-labelledby="featured-heading">
        <Carousel heading={<h2 id="featured-heading">Featured Music</h2>} count={featured.length} single>
          {featured.map(item => <Link key={item.href} href={item.href} className={styles.feature}>
            <Image src={item.image} width={640} height={480} sizes="(max-width: 700px) 90vw, 540px" alt="" />
            <div>
              <p className="eyebrow">{item.category}</p>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <strong>{item.action} →</strong>
            </div>
          </Link>)}
        </Carousel>
      </section>

      <section className={styles.section} id="music" aria-labelledby="collections-heading">
        <h2 id="collections-heading">Find Your Collection</h2>
        <div className={styles.collectionGrid}>
          {collections.map(item => {
            const group = songs.filter(song => song.collection === item.id);
            const tracks = buildListeningQueue(group).tracks;
            return <article key={item.id} className={styles.card}>
              <Image src={`/collections/${item.art}.webp`} alt="" width={640} height={360}
                sizes="(max-width: 700px) 90vw, (max-width: 1080px) 45vw, 360px" />
              <div>
                <small>{group.length} songs</small>
                <h3><Link href={item.path}>{item.title}</Link></h3>
                <p>{item.description}</p>
                <footer>
                  <span>Browse →</span>
                  {tracks.length > 0 && <PlayButton tracks={tracks} title={item.title} label="Play" />}
                </footer>
              </div>
            </article>;
          })}
        </div>
      </section>

      <section className={styles.section} id="recent" aria-labelledby="recent-heading">
        <Carousel heading={<h2 id="recent-heading">Recently Released</h2>} count={recent.length}>
          {recent.map(item => <Link key={item.href} href={item.href} className={styles.recent}>
            <Image src={item.image} alt="" width={640} height={360} sizes="(max-width: 600px) 90vw, 400px" />
            <small>{item.kind} · {formatAlbumDate(item.date)}</small>
            <h3>{item.title}</h3>
          </Link>)}
        </Carousel>
      </section>

      <section className={styles.listenSection} id="listen">
        <div className={styles.sectionHeading}>
          <p className="eyebrow">Listen &amp; Follow</p>
          <h2>Follow Tuned Testimony</h2>
          <p>
            Take the music with you. Open your favorite service, then subscribe,
            follow, or add Tuned Testimony to your favorites there. You may need to sign in.
          </p>
        </div>
        <div className={styles.platformGrid}>
        {platforms.map((platform) => {
          const Icon = platform.icon;

          return (
            <a
              className={styles.platformLink}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              key={platform.name}
            >
              <Icon className={styles.platformIcon} aria-hidden="true" />
              <span className={styles.platformLabel}>
                <span>{platform.name}</span>
                <span className={styles.platformAction}>{platform.action}</span>
              </span>
            </a>
          );
        })}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
