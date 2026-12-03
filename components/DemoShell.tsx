"use client";

import { useFrame } from "./AppFrame";

type Props = {
  /** e.g. "05 · Gole Calculator" */
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

/** Standard page chrome: header with the "Show decimal digits" switch, <main>, attribution footer. */
export default function DemoShell({ title, subtitle, children }: Props) {
  const { showDecimal, setShowDecimal, toggleMenu } = useFrame();
  return (
    <>
      <header className="demo">
        <div>
          <button className="menu-btn" aria-label="Show page list" onClick={toggleMenu}>☰ Pages</button>
          <h1>{title}</h1>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
        <div className="switch-float">
          <label className="switch">
            <input type="checkbox" role="switch" checked={showDecimal} onChange={(e) => setShowDecimal(e.target.checked)} />
            <span className="switch-track" aria-hidden="true"><span className="switch-thumb" /></span>
            Show decimal digits
          </label>
        </div>
      </header>
      <main>{children}</main>
      <footer className="demo">
        Gole Number System&trade; by eSetu Solutions Pvt. Ltd. &ndash; <a href="https://www.esetu.in">https://www.esetu.in</a>.
        GoleStandard font used under the{" "}
        <a href="https://www.esetu.in/gole-number-system/licence">Gole Number System Community Licence v1.0</a>. Example code: MIT.
      </footer>
    </>
  );
}
