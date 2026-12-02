"use client";

import Link from "next/link";
import { useFrame } from "./AppFrame";

type Props = {
  /** e.g. "05 · Gole Calculator" */
  title: string;
  subtitle?: string;
  /** Link to this example's README (GitHub). Omit on the overview. */
  readme?: string;
  children: React.ReactNode;
};

/** Standard page chrome: header with the "Show decimal digits" switch, <main>, attribution footer. */
export default function DemoShell({ title, subtitle, readme, children }: Props) {
  const { showDecimal, setShowDecimal, toggleMenu } = useFrame();
  return (
    <>
      <header className="demo">
        <div>
          <button className="menu-btn" aria-label="Show page list" onClick={toggleMenu}>☰ Pages</button>
          <h1>{title}</h1>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
        <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
          <label className="toggle">
            <input type="checkbox" checked={showDecimal} onChange={(e) => setShowDecimal(e.target.checked)} /> Show decimal digits
          </label>
          <Link href="/">All examples</Link>
          {readme ? <a href={readme}>README</a> : null}
        </div>
      </header>
      <main>{children}</main>
      <footer className="demo">
        Gole Number System&trade; by eSetu Solutions Pvt. Ltd. &ndash; <a href="https://esetu.in">https://esetu.in</a>.
        GoleStandard font used under the{" "}
        <a href="https://www.esetu.in/gole-number-system/licence">Gole Number System Community Licence v1.0</a>. Example code: MIT.
      </footer>
    </>
  );
}
