"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";

type Frame = { showDecimal: boolean; setShowDecimal: (v: boolean) => void; toggleMenu: () => void };
const FrameContext = createContext<Frame | null>(null);

export function useFrame(): Frame {
  const f = useContext(FrameContext);
  if (!f) throw new Error("useFrame must be used inside <AppFrame>");
  return f;
}

/** Two-column layout: sidebar + page. Holds the "Show decimal digits" switch across page changes. */
export default function AppFrame({ children }: { children: React.ReactNode }) {
  const [showDecimal, setShowDecimal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // The CSS keys off body classes, as in the original static pages.
  useEffect(() => { document.body.classList.toggle("show-decimal", showDecimal); }, [showDecimal]);
  useEffect(() => { document.body.classList.toggle("menu-open", menuOpen); }, [menuOpen]);
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <FrameContext.Provider value={{ showDecimal, setShowDecimal, toggleMenu: () => setMenuOpen((o) => !o) }}>
      <div className="layout">
        <Sidebar />
        <div className="content">{children}</div>
      </div>
    </FrameContext.Provider>
  );
}
