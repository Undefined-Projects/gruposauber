import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/components/productCatalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Producto no encontrado | Grupo Sauber" };
  }

  return {
    title: `${product.name} | Grupo Sauber`,
    description: product.description,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="bg-white px-5 pb-16 pt-6 text-neutral-950 sm:px-10 sm:pb-20">
      <div className="mx-auto max-w-[1440px]">
        <nav aria-label="Ruta de navegación" className="mb-8 sm:mb-12">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-neutral-600">
            <li>
              <Link className="hover:text-[#e9661b]" href="/">
                Inicio
              </Link>
            </li>
            <li aria-hidden="true">&gt;</li>
            <li>
              <Link
                className="hover:text-[#e9661b]"
                href="/#productos"
              >
                Productos
              </Link>
            </li>
            <li aria-hidden="true">&gt;</li>
            <li aria-current="page" className="font-medium text-neutral-900">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-16">
          <div className="relative isolate flex min-h-[360px] items-center justify-center overflow-hidden bg-[#f5f5f5] sm:min-h-[500px]">
            <Image
              src={product.effect}
              alt=""
              aria-hidden="true"
              width={343}
              height={142}
              className="absolute inset-x-0 bottom-0 -z-10 h-auto w-full"
            />
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                width={512}
                height={1213}
                priority
                className="h-[310px] w-auto object-contain sm:h-[420px]"
              />
            ) : (
              <div
                role="img"
                aria-label={`Placeholder de imagen para ${product.name}`}
                className="mx-8 flex aspect-[0.8] max-h-[360px] w-full max-w-[300px] items-center justify-center border border-dashed border-neutral-400 bg-white/50 px-5 text-center text-sm text-neutral-500 sm:max-h-[420px]"
              >
                Imagen de producto pendiente
              </div>
            )}
          </div>

          <section aria-labelledby="product-title" className="lg:pt-5">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#e9661b]">
              {product.category}
            </p>
            <h1
              id="product-title"
              className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl"
            >
              {product.name}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-neutral-700">
              {product.description}
            </p>

            <Link
              href={`mailto:gruposauber@gmail.com?subject=${encodeURIComponent(
                `Información sobre ${product.name}`,
              )}`}
              className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-[#ff771d] px-8 font-semibold text-white transition-colors hover:bg-[#ed6711] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff771d]"
            >
              Solicitar información
            </Link>

            <p className="mt-7 border-b border-neutral-200 pb-4 text-sm text-neutral-700">
              Presentación:{" "}
              <span className="font-medium text-neutral-950">
                {product.presentation}
              </span>
            </p>

            <ul className="mt-5 space-y-4">
              {product.features.map((feature) => (
                <li
                  key={feature}
                  className="flex gap-3 text-base leading-relaxed text-neutral-700"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-[#ff771d]"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
