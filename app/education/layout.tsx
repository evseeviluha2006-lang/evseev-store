import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Академия — обучение шитью",
  description:
    "Модули обучения шитью от EVSEEV: конструирование, пошив и работа с денимом. Запись на курс в Калининграде.",
};

export default function EducationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
