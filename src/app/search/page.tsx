import Form from "next/form";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { songs } from "@/data/songs";
import { searchCatalog } from "@/lib/discovery";
import styles from "./page.module.css";

export const metadata = { title: "Search | Tuned Testimony" };

export default async function SearchPage({ searchParams }: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const results = searchCatalog(songs, query);
  return <main className={styles.page}>
    <SiteHeader />
    <section className={styles.search}>
      <p className="eyebrow">All collections</p>
      <h1>Search the music</h1>
      <Form action="/search" role="search">
        <input key={query} name="q" type="search" aria-label="Search the catalog" defaultValue={query}
          placeholder="Title, scripture, speaker, style or hymn number" autoFocus={!query} required />
        <button className="button button-primary">Search</button>
      </Form>
      {query ? <p>{results.length ? `${results.length} ${results.length === 1 ? "result" : "results"} for “${query}”` : "No matches. Try a shorter title or a different reference."}</p> : null}
      {!results.length && <div className={styles.examples}>Try {["John 3:16", "Hymn #2", "Jeffrey R. Holland", "The Gospels"].map(term =>
        <Link key={term} href={{ pathname: "/search", query: { q: term } }}>{term}</Link>)}</div>}
      {results.map(result => <Link className={styles.result} key={result.href} href={result.href} prefetch={false}>
        <strong>{result.title}</strong>
        <span>{result.detail}</span>
      </Link>)}
    </section>
    <SiteFooter />
  </main>;
}
