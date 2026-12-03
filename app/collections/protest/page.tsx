import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CollectionHero from "@/_components/CollectionHero";
import ProductCard from "@/_components/ProductCard";
import { products } from "@/lib/products";
import { getProtestPhotos } from "@/lib/protest";

const protestProducts = products.filter((product) => product.collection === "protest");

const poster = "/collections/protest/cover.webp";

export const metadata: Metadata = {
  title: "Protest — показ 30.11.2026",
  description:
    "PROTEST — коллекция EVSEEV, посвященная показу 30 ноября 2026 года. Восемь цельных образов, собранных вручную.",
  alternates: { canonical: "/collections/protest" },
  openGraph: {
    type: "website",
    title: "PROTEST — показ 30.11.2026",
    description:
      "Коллекция, посвященная показу 30 ноября 2026 года. Восемь цельных образов, собранных вручную.",
    url: "/collections/protest",
    images: [{ url: poster, alt: "PROTEST — показ 30.11.2026" }],
  },
};

export default async function ProtestCollection() {
  const allPhotos = await getProtestPhotos();
  const productImages = new Set(protestProducts.flatMap((product) => product.images));
  const showPhotos = allPhotos.filter((photo) => !productImages.has(photo));

  return (
    <main>
      <CollectionHero
        title="PROTEST"
        tag="Show / 30.11.2026"
        description="Коллекция, посвященная показу 30 ноября 2026 года. Восемь цельных образов, собранных вручную из найденных материалов и старых вещей."
        poster={poster}
        video="/collections/protest/show.mp4"
        year="2026"
        count={protestProducts.length}
        countUnit="образов"
      />

      <section className="wrap py-9 md:py-12">
        <div className="grid gap-8 border-b border-line pb-8 md:grid-cols-[minmax(0,1fr)_minmax(0,420px)] md:items-start md:gap-16">
          <div>
            <p className="eyebrow text-muted">О коллекции</p>
            <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-muted md:text-sm">
              PROTEST — отдельная глава архива EVSEEV. Здесь собраны образы с
              показа 30 ноября 2026 года: переработанные вещи, ручная окраска и
              деконструкция. Каждый предмет существует в единственном экземпляре.
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-[9px] uppercase tracking-[0.14em] text-muted md:grid-cols-3">
            <div>
              <dt>Дата</dt>
              <dd className="mt-1 text-ink">30.11.2026</dd>
            </div>
            <div>
              <dt>Формат</dt>
              <dd className="mt-1 text-ink">Show / archive</dd>
            </div>
            <div>
              <dt>Образов</dt>
              <dd className="mt-1 text-ink">{String(protestProducts.length).padStart(2, "0")}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 md:mt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-muted">Коллекция / 2026</p>
              <h2 className="display-sm mt-2 text-[clamp(1.8rem,4vw,3rem)]">
                ОБРАЗЫ
              </h2>
            </div>
            <span className="text-[9px] uppercase tracking-[0.18em] text-muted">
              {String(protestProducts.length).padStart(2, "0")} / 1 of 1
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-4 md:gap-x-5">
            {protestProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>

        {showPhotos.length > 0 && (
          <div className="mt-14 border-t border-line pt-8 md:mt-20 md:pt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-muted">Архив показа</p>
                <h2 className="display-sm mt-2 text-[clamp(1.8rem,4vw,3rem)]">
                  КАДРЫ
                </h2>
              </div>
              <span className="text-[9px] uppercase tracking-[0.18em] text-muted">
                {String(showPhotos.length).padStart(2, "0")} фото
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-3 md:gap-x-5 md:gap-y-7">
              {showPhotos.map((photo, index) => (
                <figure key={photo} className="group">
                  <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
                    <Image
                      src={photo}
                      alt={`PROTEST — кадр ${index + 1}`}
                      fill
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-paper/85 px-2 py-1 text-[9px] tabular-nums tracking-[0.16em] text-ink backdrop-blur-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </figure>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 md:mt-16">
          <span className="text-[9px] uppercase tracking-[0.18em] text-muted">
            Капсула 04 / Protest
          </span>
          <Link
            href="/collections"
            className="group inline-flex items-center gap-4 border-b border-ink pb-1.5 text-[10px] uppercase tracking-[0.18em]"
          >
            Все коллекции
            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
              →
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
