import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import "./styles.css";

export const metadata: Metadata = {
  title: "DevOrbit Build — Open-source developer community",
  description: "Discover community open-source projects, submit your repository, and explore separate skills assessments.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-ZA"><body>{children}</body></html>;
}
