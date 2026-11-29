import Image from "next/image";

const caseCaption = "Pruebas de remoción de grasa en campo";

function CaseCard({ className = "" }) {
  return (
    <article
      className={`group relative isolate min-h-[190px] overflow-hidden rounded-xl bg-neutral-300 md:min-h-0 ${className}`}
    >
      <Image
        src="/img/realImage.png"
        alt="Producto D'grade en uso"
        fill
        sizes="(min-width: 768px) 40vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
      <p className="absolute inset-x-4 bottom-4 text-xs font-semibold text-white sm:text-sm">
        {caseCaption}
      </p>
    </article>
  );
}

export default function Cases() {
  return (
    <section
      aria-label="Casos reales"
      className="bg-[#f4f4f4] px-5 pb-14 pt-14 sm:px-10 sm:pb-16 sm:pt-20"
    >
      <div className="mx-auto grid max-w-[1168px] grid-cols-1 gap-3 md:h-[408px] md:grid-cols-[0.7fr_1fr_1.3fr] md:grid-rows-[1.6fr_1fr]">
        <CaseCard className="md:col-start-1 md:row-start-1 md:row-span-2" />
        <CaseCard className="md:col-start-2 md:row-start-1" />
        <CaseCard className="md:col-start-2 md:row-start-2" />
        <CaseCard className="md:col-start-3 md:row-start-1 md:row-span-2" />
      </div>

      <div
        className="mx-auto mt-16 flex w-fit items-center gap-2 text-center text-sm font-semibold leading-[1.1] text-neutral-950 sm:mt-20"
        aria-label="Top 50 startups en Chihuahua"
      >
        <Image
          src="/svg/Left.svg"
          alt=""
          aria-hidden="true"
          width={31}
          height={55}
          className="h-[55px] w-[25px] object-contain"
        />
        <div className="flex flex-col items-center">
          <span>Top 50</span>
          <span>startups en</span>
          <span>chihuahua</span>
          <Image
            src="/svg/star.svg"
            alt=""
            aria-hidden="true"
            width={10}
            height={10}
            className="mt-2 size-[10px]"
          />
        </div>
        <Image
          src="/svg/Right.svg"
          alt=""
          aria-hidden="true"
          width={31}
          height={55}
          className="h-[55px] w-[25px] object-contain"
        />
      </div>
    </section>
  );
}
