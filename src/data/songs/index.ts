import { scriptureAlbums } from "./scripture/albums";
import { byuEducationWeekSongs } from "./speeches-songified/byu-education-week";
import { byuSpeechesSongs } from "./speeches-songified/byu-speeches";
import { aRoyalArmySongs } from "./hymns/a-royal-army";
import { boundlessGraceSongs } from "./hymns/boundless-grace";
import { everNearSongs } from "./hymns/ever-near";
import { goodlySongs } from "./hymns/goodly";
import { primaryDaysSongs } from "./hymns/primary-days";
import { josephsVisionSongs } from "./hymns/josephs-vision";
import { truthRestoredSongs } from "./hymns/truth-restored";
import { theWorldRejoicesSongs } from "./hymns/the-world-rejoices";
import { hymnSingles } from "./hymns/singles";
import { internationalSingles } from "./international/singles";
import { kidsSingles } from "./kids/singles";
import { originalSingles } from "./originals/singles";
import { scriptureSingles } from "./scripture/singles";
import { october2026ConferenceSongs } from "./conference/2020s/2026-october";
import { april2026ConferenceSongs } from "./conference/2020s/2026-april";
import { october2025ConferenceSongs } from "./conference/2020s/2025-october";
import { april2021ConferenceSongs } from "./conference/2020s/2021-april";
import { october2018ConferenceSongs } from "./conference/2010s/2018-october";
import { april2013ConferenceSongs } from "./conference/2010s/2013-april";
import { april2007ConferenceSongs } from "./conference/2000s/2007-april";
import { april1998ConferenceSongs } from "./conference/1990s/1998-april";
import { april1989ConferenceSongs } from "./conference/1980s/1989-april";
import { april1976ConferenceSongs } from "./conference/1970s/1976-april";
import { october1999ConferenceSongs } from "./conference/1990s/1999-october";
import { april1999ConferenceSongs } from "./conference/1990s/1999-april";
import { october1998ConferenceSongs } from "./conference/1990s/1998-october";
import { october1997ConferenceSongs } from "./conference/1990s/1997-october";
import { april1997ConferenceSongs } from "./conference/1990s/1997-april";
import { october1996ConferenceSongs } from "./conference/1990s/1996-october";
import { april1996ConferenceSongs } from "./conference/1990s/1996-april";
import { october1995ConferenceSongs } from "./conference/1990s/1995-october";
import { april1995ConferenceSongs } from "./conference/1990s/1995-april";
import { october1994ConferenceSongs } from "./conference/1990s/1994-october";
import { april1994ConferenceSongs } from "./conference/1990s/1994-april";
import { october1993ConferenceSongs } from "./conference/1990s/1993-october";
import { april1993ConferenceSongs } from "./conference/1990s/1993-april";
import { october1992ConferenceSongs } from "./conference/1990s/1992-october";
import { april1992ConferenceSongs } from "./conference/1990s/1992-april";
import { october1991ConferenceSongs } from "./conference/1990s/1991-october";
import { april1991ConferenceSongs } from "./conference/1990s/1991-april";
import { october1990ConferenceSongs } from "./conference/1990s/1990-october";
import { april1990ConferenceSongs } from "./conference/1990s/1990-april";
import { october1989ConferenceSongs } from "./conference/1980s/1989-october";
import { october1988ConferenceSongs } from "./conference/1980s/1988-october";
import { april1988ConferenceSongs } from "./conference/1980s/1988-april";
import { october1987ConferenceSongs } from "./conference/1980s/1987-october";
import { april1987ConferenceSongs } from "./conference/1980s/1987-april";
import { october1986ConferenceSongs } from "./conference/1980s/1986-october";
import { april1986ConferenceSongs } from "./conference/1980s/1986-april";
import { october1985ConferenceSongs } from "./conference/1980s/1985-october";
import { april1985ConferenceSongs } from "./conference/1980s/1985-april";
import { october1984ConferenceSongs } from "./conference/1980s/1984-october";
import { april1984ConferenceSongs } from "./conference/1980s/1984-april";

export const songs = [
  ...byuSpeechesSongs,
  ...byuEducationWeekSongs,
  ...aRoyalArmySongs,
  ...boundlessGraceSongs,
  ...everNearSongs,
  ...goodlySongs,
  ...primaryDaysSongs,
  ...josephsVisionSongs,
  ...truthRestoredSongs,
  ...theWorldRejoicesSongs,
  ...hymnSingles,
  ...internationalSingles,
  ...kidsSingles,
  ...originalSingles,
  ...scriptureSingles,
  ...scriptureAlbums.flatMap(album => album.tracks),
  ...october2026ConferenceSongs,
  ...april2026ConferenceSongs,
  ...october2025ConferenceSongs,
  ...april2021ConferenceSongs,
  ...october2018ConferenceSongs,
  ...april2013ConferenceSongs,
  ...april2007ConferenceSongs,
  ...april1998ConferenceSongs,
  ...april1989ConferenceSongs,
  ...april1976ConferenceSongs,
  ...october1999ConferenceSongs,
  ...april1999ConferenceSongs,
  ...october1998ConferenceSongs,
  ...october1997ConferenceSongs,
  ...april1997ConferenceSongs,
  ...october1996ConferenceSongs,
  ...april1996ConferenceSongs,
  ...october1995ConferenceSongs,
  ...april1995ConferenceSongs,
  ...october1994ConferenceSongs,
  ...april1994ConferenceSongs,
  ...october1993ConferenceSongs,
  ...april1993ConferenceSongs,
  ...october1992ConferenceSongs,
  ...april1992ConferenceSongs,
  ...october1991ConferenceSongs,
  ...april1991ConferenceSongs,
  ...october1990ConferenceSongs,
  ...april1990ConferenceSongs,
  ...october1989ConferenceSongs,
  ...october1988ConferenceSongs,
  ...april1988ConferenceSongs,
  ...october1987ConferenceSongs,
  ...april1987ConferenceSongs,
  ...october1986ConferenceSongs,
  ...april1986ConferenceSongs,
  ...october1985ConferenceSongs,
  ...april1985ConferenceSongs,
  ...october1984ConferenceSongs,
  ...april1984ConferenceSongs,
];
