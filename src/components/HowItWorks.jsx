import Image from "next/image";

const steps = [
  {
    image: "/img/howItWorks1.png",
    title: "Aplica",
    description:
      "Aplica sobre una superficie lavable y sigue la dilución indicada para la tarea.",
    alt: "Aplicación de D’grade sobre una superficie sucia",
  },
  {
    image: "/img/howItWorks2.png",
    title: "Reposa",
    description:
      "Deja actuar de 2 a 10 minutos, según la suciedad y las indicaciones de uso.",
    alt: "D’grade reposando sobre la superficie",
  },
  {
    image: "/img/howItWorks3.png",
    title: "Talla",
    description:
      "Talla con una fibra, cepillo o paño, usando acción controlada según la superficie.",
    alt: "Tallado de la superficie con un cepillo",
  },
  {
    image: "/img/howItWorks.png",
    title: "Retira",
    description:
      "Retira los residuos con un paño húmedo o agua, de acuerdo con el protocolo.",
    alt: "Retiro del producto con un paño limpio",
  },
];

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-title"
      className="bg-[#f4f4f4] px-6 py-14 sm:px-10 sm:py-16"
    >
      <div className="mx-auto max-w-[1120px]">
        <header className="mb-8 text-center sm:mb-10">
          <h2
            id="how-it-works-title"
            className="text-4xl font-medium tracking-tight text-neutral-950 sm:text-5xl"
          >
            Cómo funciona
          </h2>
          <p className="mt-1 text-xs text-neutral-500 sm:text-sm">
            Una aplicación adecuada combina dilución, tiempo de contacto y
            acción mecánica según la suciedad y la superficie.
          </p>
        </header>

        <ol className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => (
            <li key={step.title} className="min-w-0">
              <p className="mb-1 text-sm font-semibold text-neutral-950">
                {index + 1}
              </p>
              <Image
                src={step.image}
                alt={step.alt}
                width={512}
                height={494}
                sizes="(min-width: 1024px) 250px, (min-width: 640px) 45vw, 90vw"
                className="mx-auto h-[210px] w-full object-contain sm:h-[220px]"
              />
              <h3 className="mt-3 text-xl font-semibold leading-tight text-neutral-950">
                {step.title}
              </h3>
              <p className="mt-1 text-sm leading-snug text-neutral-900">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
