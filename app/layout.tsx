import type { Metadata, Viewport } from "next";
import AppFrame from "@/components/AppFrame";
// Official GoleStandard font (Ligature build) from npm: text stays digits, the font joins each pair.
// The bundler copies the font files into the build, so the site needs no CDN.
import "@esetu-solutions/gole-number-system-fonts/ligature.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Gole Number System — use-case examples", template: "%s · Gole Number System examples" },
  description: "Runnable demos of the Gole Number System, a base-100 numeral system by eSetu Solutions Pvt. Ltd.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppFrame>{children}</AppFrame>
      </body>
    </html>
  );
}
