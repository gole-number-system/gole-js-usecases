"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { GROUPS, PAGES, REPO_URL, byNum } from "@/lib/pages";

export default function Sidebar() {
  const pathname = usePathname();
  const current = pathname.split("/").filter(Boolean)[0] ?? "";
  const [q, setQ] = useState("");
  const asideRef = useRef<HTMLElement>(null);
  const query = q.trim().toLowerCase();
  const match = (n: string) => !query || `${n} ${byNum(n).title}`.toLowerCase().includes(query);

  // Keep the current page visible in a long menu (scroll the menu only, not the page).
  useEffect(() => {
    const aside = asideRef.current;
    const active = aside?.querySelector<HTMLElement>("a.active");
    if (aside && active) aside.scrollTop = Math.max(0, active.offsetTop - aside.clientHeight / 2);
  }, [current]);

  return (
    <aside className="side" aria-label="All examples" ref={asideRef}>
      <Link className="brand" href="/">Gole Number System</Link>
      <div className="sub">{PAGES.length} use-case examples</div>
      <input type="text" className="side-filter" placeholder="Filter pages…" aria-label="Filter pages"
        value={q} onChange={(e) => setQ(e.target.value)} />
      <nav>
        <Link className={current ? "home" : "home active"} href="/" aria-current={current ? undefined : "page"}>
          <span className="n">⌂</span><span>Overview</span>
        </Link>
        {GROUPS.map(([group, nums]) => {
          const shown = nums.filter(match);
          if (!shown.length) return null;
          return (
            <div key={group}>
              <div className="group">{group}</div>
              {shown.map((n) => {
                const p = byNum(n);
                const on = p.slug === current;
                return (
                  <Link key={n} href={`/${p.slug}/`} className={on ? "active" : undefined} aria-current={on ? "page" : undefined}>
                    <span className="n">{n}</span><span>{p.title}</span>
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>
      <div className="foot">
        <a href={REPO_URL}>Source</a> · <a href="https://www.esetu.in">www.esetu.in</a> ·{" "}
        <a href="https://www.esetu.in/gole-number-system/licence">Licence</a>
      </div>
    </aside>
  );
}
