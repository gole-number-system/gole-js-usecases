"use client"; // react-gole uses React context; its npm source has no "use client" directive.


import DemoShell from "@/components/DemoShell";
import { PAGES } from "@/lib/pages";
import Cards from "./Cards";
import s from "./page.module.css";
import { goleCount } from "@gole-number-system/gole-core";
import { Gole } from "@/components/Gole";

const HERO = "1863486135148634156";

export default function Overview() {
  return (
    <DemoShell title="Overview"
      subtitle={`${PAGES.length} runnable demos. Base 100: every symbol is a pair of decimal digits.`}>
      <section className="card">
        <p className={s.intro}>
          The <b>Gole Number System</b> is a base-100 numeral system. Each Gole symbol stands
          for one pair of decimal digits (00–99), so a number with <i>n</i> digits is written with ⌈<i>n</i>/2⌉ symbols. It
          changes how numbers are written, not their values. This app is a demo of all {PAGES.length} use cases, from
          converters and clocks to invoices, dashboards and shipping labels. Each page shows real-world numbers in Gole; turn
          on <b>Show decimal digits</b> to compare them with ordinary digits.
        </p>
        <p className={s.fontNote}>
          Everything here is rendered with the GoleStandard font:{" "}
          <a href="https://github.com/esetu-solutions/gole-number-system-fonts">github.com/esetu-solutions/gole-number-system-fonts</a>
        </p>
      </section>
      <section className={`${s.hero} card`}>
        <div className="small muted">{HERO} — {HERO.length} digits</div>
        <div className="huge"><Gole value={HERO} /></div>
        <div className="saving">{goleCount(HERO)} Gole symbols</div>
      </section>
      <Cards />
    </DemoShell>
  );
}
