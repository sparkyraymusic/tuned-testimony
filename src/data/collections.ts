import type { SongCollection } from "./songs/types";

export const collections = [
  { id: "Hymns", title: "Hymns", path: "/hymns", art: "hymns", description: "Familiar hymns of worship, comfort, and faith in fresh arrangements." },
  { id: "Scripture", title: "Scripture Songs", path: "/scripture", art: "scriptures", description: "Learn and remember scripture passages through music." },
  { id: "Conference", title: "Conference Talk Songs", path: "/conference", art: "conference", description: "Revisit General Conference messages through songs inspired by the talks." },
  { id: "Speeches Songified", title: "Speeches Songified", path: "/speeches-songified", art: "speeches-songified-text-free", description: "Songs drawn from speeches about faith, grace, and everyday life." },
  { id: "Originals", title: "Original Songs", path: "/originals", art: "originals", description: "Original music about faith, family, hope, and the moments that shape us." },
  { id: "International", title: "International Hymns", path: "/international", art: "international", description: "Beloved hymns sung in languages from around the world." },
  { id: "Kids", title: "Children’s Hymns", path: "/kids", art: "childrens", description: "Songs of faith for children and families to learn and sing together." },
] satisfies { id: SongCollection; title: string; path: string; art: string; description: string }[];
