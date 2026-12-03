import type { Metadata } from "next";
import { getProduct } from "@/lib/products";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Товар не найден",
      robots: { index: false, follow: false },
    };
  }

  const description = product.description.slice(0, 200);
  const image = product.images[0];

  return {
    title: product.name,
    description,
    alternates: { canonical: `/catalog/${product.id}` },
    openGraph: {
      type: "website",
      title: product.name,
      description,
      url: `/catalog/${product.id}`,
      images: image ? [{ url: image, alt: product.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default function ProductLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
