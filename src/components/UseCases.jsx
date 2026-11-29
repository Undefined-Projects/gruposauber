import Image from "next/image";

const uses = [
  {
    title: "Uso Industrial",
    description:
      "Remueve grasa y suciedad adherida en equipos y superficies lavables. Sigue la dilución y el protocolo indicados.",
    image: "/img/industrial.png",
    icon: "/svg/factory.svg",
    iconAlt: "Uso industrial",
  },
  {
    title: "Uso Doméstico",
    description:
      "Una alternativa para la grasa difícil en cocinas y otras superficies lavables. Consulta las indicaciones de uso.",
    image: "/img/domesticUse.png",
    icon: "/svg/HomeIcon.svg",
    iconAlt: "Uso doméstico",
  },
];

function UseCard({ item }) {
  return (
    <article className="relative isolate min-h-[142px] overflow-visible sm:min-h-[164px]">
      <div className="absolute inset-0 -z-10 overflow-hidden rounded-lg bg-neutral-700">
        <Image
          src={item.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 1050px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/45 to-black/75" />
      </div>

      <Image
        src={item.icon}
        alt=""
        aria-hidden="true"
        width={24}
        height={24}
        className="absolute left-4 top-4 size-5"
      />

      <div className="flex min-h-[142px] items-center justify-end pr-20 text-right text-white sm:min-h-[164px] sm:pr-24">
        <div className="max-w-[400px]">
          <h3 className="text-2xl font-medium leading-tight sm:text-3xl">
            {item.title}
          </h3>
          <p className="mt-1 text-xs leading-snug text-white/90 sm:text-sm">
            {item.description}
          </p>
        </div>
      </div>

      <Image
        src="/img/dgradeImg.png"
        alt="Botella de D’grade"
        width={512}
        height={1213}
        className="absolute -right-1 -top-5 z-10 h-[calc(100%+2.5rem)] w-auto object-contain sm:-right-2 sm:-top-7"
      />
    </article>
  );
}

export default function UseCases() {
  return (
    <section
      id="usos"
      aria-labelledby="uses-title"
      className="bg-[#f4f4f4] px-5 py-12 sm:px-10 sm:py-16"
    >
      <div className="mx-auto max-w-[1050px]">
        <h2
          id="uses-title"
          className="mb-6 text-3xl font-medium tracking-tight text-neutral-950 sm:mb-8 sm:text-4xl"
        >
          D’grade funciona para:
        </h2>
        <div className="space-y-6 sm:space-y-8">
          {uses.map((item) => (
            <UseCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
