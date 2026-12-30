import assert from "node:assert/strict";
import test from "node:test";
import { scriptureAlbums } from "../src/data/songs/scripture/albums.ts";
import { availableLinks } from "../src/data/songs/get-song-video.ts";
import { buildListeningQueue } from "../src/lib/listening.ts";

test("Gospels links and playback respect the lyric video schedule", (t) => {
  const { tracks } = scriptureAlbums.find(album => album.slug === "the-gospels");
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-12-30") });
  assert.deepEqual(buildListeningQueue(tracks).tracks.map(track => track.videoId), ["vJ0P8o8p96U"]);
  for (const track of tracks) {
    const links = availableLinks(track.links);
    assert.ok(links.some(link => link.name === "Scripture"));
    const suno = links.find(link => link.name === "Suno");
    assert.ok(suno.url.startsWith("https://suno.com/s/"));
    assert.equal(suno.sunoModel, track === tracks[0] ? "v6.0" : "v6.1");
    const video = track.links.find(link => link.name === "YouTube Lyric Video");
    if (video.availableAt) {
      const release = Date.parse(video.availableAt);
      assert.ok(!availableLinks(track.links, release - 1).includes(video));
      assert.ok(availableLinks(track.links, release).includes(video));
    }
  }
  t.mock.timers.setTime(Date.parse("2027-01-22T13:00:00Z"));
  assert.equal(buildListeningQueue(tracks).tracks.length, 2);
  t.mock.timers.setTime(Date.parse("2027-06-11T13:00:00Z"));
  assert.equal(buildListeningQueue(tracks).tracks.length, 15);
});
