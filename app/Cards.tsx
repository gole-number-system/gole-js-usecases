"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ICONS } from "@/components/icons";
import { PAGES } from "@/lib/pages";
import s from "./page.module.css";
import { goleLabel } from "@gole-number-system/gole-core";
import { Gole } from "@gole-number-system/react-gole";

/** Overview cards. Touch screens have no hover: first tap slides a card open, second tap opens it. */
export default function Cards() {
  const [touch, setTouch] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => setTouch(matchMedia("(hover: none)").matches), []);

  return (
    <section className={s.cards}>
      {PAGES.map((p, i) => (
        <Link key={p.slug} href={`/${p.slug}/`} className={open === p.slug ? `${s.card} ${s.open}` : s.card}
          style={{ "--i": i } as React.CSSProperties} aria-label={`${p.n} ${p.title}`}
          onClick={(e) => { if (touch && open !== p.slug) { e.preventDefault(); setOpen(p.slug); } }}>
          <div className={s.slide}>
            <div className={`${s.face} ${s.front}`}>
              <span className={s.num}>{p.n}</span>
              <div className={s.ico}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"
                  strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[p.n] }} />
              </div>
              <div className={s.t}>{p.title}</div>
            </div>
            <div className={`${s.face} ${s.back}`}>
              <div className={s.num}>{p.n}</div>
              <div className={s.t}>{p.title}</div>
              <div className={s.sample}><Gole value={p.sample} /></div>
              <div className={s.dec}>{goleLabel(p.sample)}</div>
              <div className={s.go}>Open example →</div>
            </div>
          </div>
        </Link>
      ))}
    </section>
  );
}
