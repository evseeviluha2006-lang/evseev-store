import { notFound } from "next/navigation";
import { products } from "@/lib/products";
import ProductDetail from "./ProductDetail";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.filter((p) => !p.hidden).map((p) => ({ id: p.id }));
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  if (!product) notFound();
  return <ProductDetail id={id} />;
}
