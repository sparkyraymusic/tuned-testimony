import type { Song, ScriptureVolume, StreamingLink } from "../types";

type ScriptureAlbum = {
  slug: string;
  title: string;
  volume: ScriptureVolume;
  releaseDate: string;
  seriesNumber: number;
  seriesSize: number;
  image: string;
  links: StreamingLink[];
  tracks: Song[];
};

type Track = [reference: string, title: string, links: StreamingLink[]];

function defineAlbum(
  album: Omit<ScriptureAlbum, "tracks" | "image">,
  artwork: string,
  tracks: Track[],
): ScriptureAlbum {
  return {
    ...album,
    image: `${artwork}/cover.webp`,
    tracks: tracks.map(([reference, title, links]) => {
      const id = reference.toLowerCase().replace(/[ :]/g, "-");
      return {
        slug: `${album.slug}-${id}`,
        title,
        collection: "Scripture",
        releaseType: "Album Track",
        releaseDate: album.releaseDate,
        albumSlug: album.slug,
        albumTitle: album.title,
        scriptureVolume: album.volume,
        scriptureBook: reference.slice(0, reference.lastIndexOf(" ")),
        scriptureReference: reference,
        style: "Scripture Mastery",
        description: reference,
        image: `${artwork}/${id}.webp`,
        links,
      };
    }),
  };
}

export const scriptureAlbums = [
  defineAlbum(
    {
      slug: "the-gospels",
      title: "New Testament Scripture Mastery: The Gospels",
      volume: "New Testament",
      releaseDate: "2027-01-01",
      seriesNumber: 1,
      seriesSize: 3,
      links: [],
    },
    "/songs/scripture/new-testament/the-gospels",
    [
      ["Matthew 5:14-16", "Ye Are the Light of the World", [
        { name: "Scripture", url: "https://www.churchofjesuschrist.org/study/scriptures/nt/matt/5?lang=eng" },
        { name: "Suno", sunoModel: "v6.0", url: "https://suno.com/s/BcgJ9M6ZaA5lmjG3" },
        { name: "YouTube Lyric Video", url: "https://youtu.be/w1uCkL56kbQ", availableAt: "2027-01-29T07:00:00-06:00" },
      ]],
      ["Matthew 6:24", "Two Masters", [
        { name: "Scripture", url: "https://www.churchofjesuschrist.org/study/scriptures/nt/matt/6?lang=eng" },
        { name: "Suno", sunoModel: "v6.1", url: "https://suno.com/s/ZGgbdpnWGZ5CxeF3" },
        { name: "YouTube Lyric Video", url: "https://youtu.be/X_MGBgVT_a0", availableAt: "2027-02-05T07:00:00-06:00" },
      ]],
      ["Matthew 11:28-30", "Come Unto Me", [
        { name: "Scripture", url: "https://www.churchofjesuschrist.org/study/scriptures/nt/matt/11?lang=eng" },
        { name: "Suno", sunoModel: "v6.1", url: "https://suno.com/s/O4rqPMDc5fhtd5xv" },
        { name: "YouTube Lyric Video", url: "https://youtu.be/gqGLmHCFo2c", availableAt: "2027-02-26T07:00:00-06:00" },
      ]],
      ["Matthew 16:15-19", "Thou Art the Christ", [
        { name: "Scripture", url: "https://www.churchofjesuschrist.org/study/scriptures/nt/matt/16?lang=eng" },
        { name: "Suno", sunoModel: "v6.1", url: "https://suno.com/s/v6AKbzYoTMPtPvqz" },
        { name: "YouTube Lyric Video", url: "https://youtu.be/GYf-S40EFlA", availableAt: "2027-03-26T07:00:00-06:00" },
      ]],
      ["Matthew 22:36-39", "The Great Commandments", [
        { name: "Scripture", url: "https://www.churchofjesuschrist.org/study/scriptures/nt/matt/22?lang=eng" },
        { name: "Suno", sunoModel: "v6.1", url: "https://suno.com/s/yaQUWaG1k549TWBH" },
        { name: "YouTube Lyric Video", url: "https://youtu.be/5wiAZA1PsS8", availableAt: "2027-04-30T07:00:00-06:00" },
      ]],
      ["Matthew 25:40", "Least of These", [
        { name: "Scripture", url: "https://www.churchofjesuschrist.org/study/scriptures/nt/matt/25?lang=eng" },
        { name: "Suno", sunoModel: "v6.1", url: "https://suno.com/s/L343BWaajLm4jV77" },
        { name: "YouTube Lyric Video", url: "https://youtu.be/GDlqgzC7K9g", availableAt: "2027-05-07T07:00:00-06:00" },
      ]],
      ["Luke 2:10-12", "Good Tidings of Great Joy", [
        { name: "Scripture", url: "https://www.churchofjesuschrist.org/study/scriptures/nt/luke/2?lang=eng" },
        { name: "Suno", sunoModel: "v6.1", url: "https://suno.com/s/ZjRmuuPdARjPTqPu" },
        { name: "YouTube Lyric Video", url: "https://youtu.be/vJ0P8o8p96U" },
      ]],
      ["Luke 22:19-20", "Do in Remembrance", [
        { name: "Scripture", url: "https://www.churchofjesuschrist.org/study/scriptures/nt/luke/22?lang=eng" },
        { name: "Suno", sunoModel: "v6.1", url: "https://suno.com/s/wLwVZEyKxZP1193G" },
        { name: "YouTube Lyric Video", url: "https://youtu.be/JYpmKvvrcCM", availableAt: "2027-05-28T07:00:00-06:00" },
      ]],
      ["Luke 24:36-39", "Peace Be Unto You", [
        { name: "Scripture", url: "https://www.churchofjesuschrist.org/study/scriptures/nt/luke/24?lang=eng" },
        { name: "Suno", sunoModel: "v6.1", url: "https://suno.com/s/9zIrnjkw3oX4EZks" },
        { name: "YouTube Lyric Video", url: "https://youtu.be/rwUmbrRtrg0", availableAt: "2027-06-11T07:00:00-06:00" },
      ]],
      ["John 3:5", "Born of Water and the Spirit", [
        { name: "Scripture", url: "https://www.churchofjesuschrist.org/study/scriptures/nt/john/3?lang=eng" },
        { name: "Suno", sunoModel: "v6.1", url: "https://suno.com/s/Hxn10XqShznD3Gtb" },
        { name: "YouTube Lyric Video", url: "https://youtu.be/qOAWTMBZ9Ig", availableAt: "2027-01-22T07:00:00-06:00" },
      ]],
      ["John 3:16", "For God So Loved", [
        { name: "Scripture", url: "https://www.churchofjesuschrist.org/study/scriptures/nt/john/3?lang=eng" },
        { name: "Suno", sunoModel: "v6.1", url: "https://suno.com/s/xIo8yTaLY8IfZUc0" },
        { name: "YouTube Lyric Video", url: "https://youtu.be/QyrBinFDh8Q", availableAt: "2027-01-25T07:00:00-06:00" },
      ]],
      ["John 7:17", "He Shall Know", [
        { name: "Scripture", url: "https://www.churchofjesuschrist.org/study/scriptures/nt/john/7?lang=eng" },
        { name: "Suno", sunoModel: "v6.1", url: "https://suno.com/s/dUtf0SwIiEsE0Qb5" },
        { name: "YouTube Lyric Video", url: "https://youtu.be/XabTxPcHZyI", availableAt: "2027-04-06T07:00:00-06:00" },
      ]],
      ["John 10:16", "One Fold, One Shepherd", [
        { name: "Scripture", url: "https://www.churchofjesuschrist.org/study/scriptures/nt/john/10?lang=eng" },
        { name: "Suno", sunoModel: "v6.1", url: "https://suno.com/s/0Rysc4m5wHiWlQPj" },
        { name: "YouTube Lyric Video", url: "https://youtu.be/LuVsdNBZ3ik", availableAt: "2027-04-09T07:00:00-06:00" },
      ]],
      ["John 14:15", "If Ye Love Me", [
        { name: "Scripture", url: "https://www.churchofjesuschrist.org/study/scriptures/nt/john/14?lang=eng" },
        { name: "Suno", sunoModel: "v6.1", url: "https://suno.com/s/cXTBoz8roKvUSoc1" },
        { name: "YouTube Lyric Video", url: "https://youtu.be/gLX3B5wyz8E", availableAt: "2027-05-21T07:00:00-06:00" },
      ]],
      ["John 17:3", "Life Eternal", [
        { name: "Scripture", url: "https://www.churchofjesuschrist.org/study/scriptures/nt/john/17?lang=eng" },
        { name: "Suno", sunoModel: "v6.1", url: "https://suno.com/s/D9DKco598mZhVDeJ" },
        { name: "YouTube Lyric Video", url: "https://youtu.be/cofofWZt070", availableAt: "2027-05-24T07:00:00-06:00" },
      ]],
    ],
  ),
];

export function formatAlbumDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });
}
