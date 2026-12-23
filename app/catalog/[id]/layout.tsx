import type { Metadata } from "next";
import { getProduct } from "@/lib/products";
import JsonLd from "@/_components/JsonLd";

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

export default async function ProductLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}>) {
  const { id } = await params;
  const product = getProduct(id);

  const productJsonLd = product
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: product.images.map((src) => `https://www.evseev.store${src}`),
        sku: product.id,
        brand: { "@type": "Brand", name: "EVSEEV" },
        offers: {
          "@type": "Offer",
          url: `https://www.evseev.store/catalog/${product.id}`,
          priceCurrency: "RUB",
          price: product.price,
          availability: product.soldOut
            ? "https://schema.org/OutOfStock"
            : "https://schema.org/InStock",
          seller: { "@id": "https://www.evseev.store/#organization" },
        },
      }
    : null;

  return (
    <>
      {productJsonLd ? <JsonLd data={productJsonLd} /> : null}
      {children}
    </>
  );
}
