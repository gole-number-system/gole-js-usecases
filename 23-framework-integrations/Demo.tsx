"use client";

import { useEffect, useState } from "react";
import DemoShell from "@/components/DemoShell";
import { goleHTML, goleLabel, goleSegments, type GoleOptions, type GoleValue } from "@gole-number-system/gole-core";
import { Gole } from "@/components/Gole";
import { useFrame } from "@/components/AppFrame";

type CustomProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "gole-number": CustomProps & { value?: string; decimals?: string; "min-pairs"?: string; decimal?: string };
      "gole-text": CustomProps & { grouping?: string; decimal?: string };
    }
  }
}

/** Same markup as goleHTML(), built with DOM calls instead of innerHTML. With `decimal`, the plain decimal value instead. */
function renderGoleInto(el: HTMLElement, value: GoleValue, options: GoleOptions): void {
  if (el.hasAttribute("decimal")) { el.replaceChildren(goleLabel(value, options)); return; }
  const wrap = document.createElement("span");
  wrap.className = "gole-number";
  wrap.setAttribute("role", "img");
  wrap.setAttribute("aria-label", goleLabel(value, options));
  for (const seg of goleSegments(value, options)) {
    if (seg.type === "text") { wrap.append(seg.text); continue; }
    const gole = (t: string) => { const sp = document.createElement("span"); sp.className = "gole"; sp.textContent = t; return sp; };
    wrap.append(gole(seg.integer), seg.separator);
    if (seg.fraction) wrap.append(gole(seg.fraction));
  }
  el.replaceChildren(wrap);
}

/** A tiny version of the official <gole-number> and <gole-text> elements. Browser-only, so defined in useEffect. */
function defineElements(): void {
  if (customElements.get("gole-number")) return;
  class GoleNumber extends HTMLElement {
    static observedAttributes = ["value", "decimals", "min-pairs", "decimal"];
    connectedCallback() { this.render(); }
    attributeChangedCallback() { this.render(); }
    render() {
      const o: GoleOptions = {};
      if (this.hasAttribute("decimals")) o.decimals = +(this.getAttribute("decimals") ?? 0);
      if (this.hasAttribute("min-pairs")) o.minPairs = +(this.getAttribute("min-pairs") ?? 0);
      renderGoleInto(this, this.getAttribute("value") ?? "", o);
    }
  }
  class GoleTextEl extends HTMLElement {
    static observedAttributes = ["decimal", "grouping"];
    source?: string;
    connectedCallback() { this.render(); }
    attributeChangedCallback() { if (this.isConnected) this.render(); }
    render() {
      this.source ??= this.textContent ?? "";
      const o: GoleOptions = {};
      const grouping = this.getAttribute("grouping");
      if (grouping) o.grouping = grouping;
      renderGoleInto(this, this.source, o);
    }
  }
  customElements.define("gole-number", GoleNumber);
  customElements.define("gole-text", GoleTextEl);
}

const SNIPPETS: [string, React.ReactNode][] = [
  ["react.jsx", <code key="p">@gole-number-system/react-gole</code>],
  ["vue.vue", <code key="p">@gole-number-system/vue-gole</code>],
  ["angular.component.ts", <code key="p">@gole-number-system/angular-gole</code>],
  ["svelte.svelte", <code key="p">@gole-number-system/svelte-gole</code>],
  ["web-components.html", <code key="p">@gole-number-system/gole-elements</code>],
  ["tailwind.html", <code key="p">@gole-number-system/gole-tailwind</code>],
  ["react-native.tsx", <code key="p">@gole-number-system/react-native-gole</code>],
  ["flutter.dart", <code key="p">flutter_gole</code>],
  ["django_jinja_filter.py", "server-side template filter (Python)"],
];

export default function Demo() {
  const [live, setLive] = useState(0);
  const { showDecimal } = useFrame();
  const dec = showDecimal ? "" : undefined; // the elements show plain decimals while the switch is on
  useEffect(defineElements, []);

  return (
    <DemoShell title="23 · Framework integrations"
      subtitle="A minimal <gole-number> / <gole-text> custom element built on @gole-number-system/gole-core, plus snippets for every official package.">
      <section className="card">
        <h2>Custom elements (works in any framework)</h2>
        <p style={{ fontSize: 22 }}>Total: <gole-number decimal={dec} value="12747.2" decimals="2"></gole-number></p>
        <p style={{ fontSize: 22 }}><gole-text decimal={dec}>Invoice 5055-002347 · 20/11/2026 · 12:05</gole-text></p>
        <p style={{ fontSize: 22 }}><gole-text decimal={dec} grouping=",">Total 1,234.5 kg</gole-text></p>
        <p style={{ fontSize: 22 }}>Live: <gole-number decimal={dec} value={String(live)}></gole-number> <button onClick={() => setLive((n) => n + 37)}>+ 37</button></p>
      </section>

      <section className="card">
        <h2>React / Next.js: this whole site</h2>
        <p className="small muted">
          This site is itself the React / Next.js integration example. Every number is rendered by{" "}
          <code>&lt;Gole&gt;</code> from <code>@gole-number-system/react-gole</code> (React elements, no innerHTML), e.g.{" "}
          <code>&lt;Gole value=&quot;12747.2&quot; decimals=&#123;2&#125; /&gt;</code>:
        </p>
        <p style={{ fontSize: 22 }}>Total: <Gole value="12747.2" decimals={2} /></p>
        <p style={{ fontSize: 22 }}>Live: <Gole value={live} /></p>
      </section>

      <section className="card small">
        <h2>Snippets in <code>snippets/</code></h2>
        <ul>
          {SNIPPETS.map(([file, what]) => <li key={file}><code>{file}</code> — {what}</li>)}
        </ul>
      </section>
    </DemoShell>
  );
}
