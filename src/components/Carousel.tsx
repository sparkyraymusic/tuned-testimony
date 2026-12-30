"use client";

import { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import styles from "./Carousel.module.css";

export default function Carousel({ children, count, single = false, heading }: { children: React.ReactNode; count: number; single?: boolean; heading?: React.ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  const [first, setFirst] = useState(0);
  const [visible, setVisible] = useState(single ? 1 : 3);

  useEffect(() => {
    const row = rail.current!;
    const update = () => {
      const step = (row.children[1] as HTMLElement | undefined)?.offsetLeft;
      if (step) {
        setVisible(Math.round(row.clientWidth / step));
        setFirst(Math.round(row.scrollLeft / step));
      }
    };
    const observer = new ResizeObserver(update);
    observer.observe(row);
    row.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: number) {
    const row = rail.current!;
    const positions = count - visible + 1;
    const target = (first + direction + positions) % positions;
    const card = row.children[target] as HTMLElement;
    row.scrollTo({ left: card.offsetLeft });
  }

  return <div>
    <div className={heading ? styles.heading : undefined}>
      {heading}
      {count > visible && <div className={styles.carouselControls}>
        <button aria-label="Previous release" onClick={() => move(-1)}><FaChevronLeft /></button>
        <span aria-live="polite" aria-atomic="true">
          {first + 1}{visible > 1 && `–${first + visible}`} of {count}
        </span>
        <button aria-label="Next release" onClick={() => move(1)}><FaChevronRight /></button>
      </div>}
    </div>
    <div className={single ? styles.spotlight : styles.rail} ref={rail}>
      {children}
    </div>
  </div>;
}
