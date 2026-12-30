"use client";

import { FaPlay, FaShuffle } from "react-icons/fa6";
import type { QueueTrack } from "@/lib/listening";
import { useListening } from "./ListeningProvider";

export default function PlayButton({ tracks, title, label, shuffle = false }: {
  tracks: QueueTrack[]; title: string; label: string; shuffle?: boolean;
}) {
  const { start } = useListening();
  const Icon = shuffle ? FaShuffle : FaPlay;
  return <button disabled={!tracks.length} aria-label={label === "Play" ? `Play ${title}` : label}
    className={`button ${label === "Play Featured" ? "button-primary" : "button-secondary"}`}
    onClick={() => start(tracks, title, shuffle)}>
    <Icon aria-hidden="true" /> {label}
  </button>;
}
