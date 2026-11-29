import Image from "next/image";
import Link from "next/link";
import { products } from "@/components/productCatalog";

function ProductCard({ product }) {
  return (
    <article>
      <Link
        href={`/productos/${product.slug}`}
        aria-label={`Ver ${product.name}`}
        className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff771d]"
      >
        <div className="relative isolate aspect-[0.73] overflow-hidden bg-[#e9e9e9] transition-shadow group-hover:shadow-lg">
          <Image
            src={product.effect}
            alt=""
            aria-hidden="true"
            width={343}
            height={142}
            className="absolute inset-x-0 bottom-0 -z-10 h-auto w-full"
          />
          <Image
            src={product.image ?? "/img/dgradeImg.png"}
            alt={product.name}
            width={512}
            height={1213}
            className="absolute left-1/2 top-[48%] z-10 h-[52%] w-auto -translate-x-1/2 -translate-y-1/2 object-contain"
          />
          {product.topSeller && (
            <span className="absolute left-3 top-3 z-20 rounded-sm bg-[#ff771d] px-2 py-1 text-[9px] font-medium leading-none text-white">
              Top seller
            </span>
          )}
        </div>
        <h2 className="mt-4 text-base leading-snug text-neutral-950 transition-colors group-hover:text-[#e9661b]">
          {product.cardName}
        </h2>
      </Link>
    </article>
  );
}

export default function Products() {
  return (
    <section
      id="productos"
      aria-labelledby="products-title"
      className="bg-[#f4f4f4] px-6 pb-12 pt-8 sm:px-10 sm:pb-14 sm:pt-10"
    >
      <div className="mx-auto max-w-[1120px]">
        <h1
          id="products-title"
          className="text-4xl font-medium tracking-tight text-neutral-950 sm:text-5xl"
        >
          Nuestros productos
        </h1>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3 lg:gap-x-16">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            disabled
            className="min-w-32 rounded-md border border-neutral-300 bg-neutral-200 px-6 py-3 text-sm font-medium text-neutral-400"
          >
            Ver más
          </button>
        </div>
      </div>
    </section>
  );
}
