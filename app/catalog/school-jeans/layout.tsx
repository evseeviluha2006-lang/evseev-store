import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "School Jeans — комплект",
  description:
    "Джинсы SCHOOL JEANS и полный образ: SEX Shirt и Log Shirt. Комплект из трёх вещей со скидкой 15%.",
};

export default function SchoolJeansLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
