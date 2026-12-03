import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Творчество и картины",
  description:
    "Творческие работы и картины основателя EVSEEV — визуальный архив бренда.",
};

export default function CreativityLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
