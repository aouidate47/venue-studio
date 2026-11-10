import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VenueStudio — Event space planner",
  description: "Explore, configure and plan events in a venue before booking.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
