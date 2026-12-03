import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Избранное",
  robots: { index: false, follow: false },
};

export default function LikesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
