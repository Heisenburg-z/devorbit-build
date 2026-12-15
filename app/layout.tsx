import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import "./styles.css";

export const metadata: Metadata = {
  title: "DevOrbit Build — Show what you shipped",
  description: "Find meaningful open-source work, get feedback from maintainers, and build a record of what you shipped.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-ZA"><body>{children}</body></html>;
}
