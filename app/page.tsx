"use client"; // react-gole uses React context; its npm source has no "use client" directive.


import DemoShell from "@/components/DemoShell";
import { PAGES } from "@/lib/pages";
import Cards from "./Cards";
import s from "./page.module.css";
import { goleCount } from "@gole-number-system/gole-core";
import { Gole } from "@gole-number-system/react-gole";

const HERO = "1863486135148634156";

export default function Overview() {
  return (
    <DemoShell title="Gole Number System — use-case examples"
      subtitle={`${PAGES.length} runnable demos. Base 100: every symbol is a pair of decimal digits.`}>
      <section className={`${s.hero} card`}>
        <div className="small muted">{HERO} — {HERO.length} digits</div>
        <div className="huge"><Gole value={HERO} /></div>
        <div className="saving">{goleCount(HERO)} Gole symbols</div>
      </section>
      <Cards />
    </DemoShell>
  );
}
