"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { collections } from "@/data/collections";
import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function dismiss(event: Event) {
      if (menu.current && !menu.current.contains(event.target as Node)) menu.current.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/">
        <Image src="/brand/mark.webp" width={44} height={24} alt="" className={styles.mark} />
        <span>Tuned Testimony</span>
      </Link>
      <nav className={styles.nav} aria-label="Main navigation">
        <Link href="/">Home</Link>
        <details ref={menu} onKeyDown={event => {
          if (event.key === "Escape") {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}>
          <summary>Collections</summary>
          <div className={styles.dropdown} onClick={() => { if (menu.current) menu.current.open = false; }}>
            <Link href="/#music">All collections</Link>
            {collections.map(item => <Link key={item.id} href={item.path}>{item.title}</Link>)}
          </div>
        </details>
        <Link href="/#recent">New Releases</Link>
        <Link href="/#listen">Listen</Link>
        <Link href="/search" aria-label="Search"><FaMagnifyingGlass aria-hidden="true" /><span>Search</span></Link>
      </nav>
    </header>
  );
}
