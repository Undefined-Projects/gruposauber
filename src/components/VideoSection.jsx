export default function VideoSection() {
  return (
    <section
      aria-labelledby="video-story-title"
      className="bg-[#f4f4f4] px-5 py-16 sm:px-10 sm:py-20"
    >
      <div className="mx-auto grid max-w-[1120px] items-start gap-8 lg:grid-cols-2 lg:gap-11">
        <div className="overflow-hidden rounded-lg bg-neutral-200 shadow-xl shadow-black/10">
          <video
            className="aspect-video w-full object-cover"
            controls
            playsInline
            preload="metadata"
            aria-label="Reportaje de Telemundo sobre el rescate de un perro cubierto de aceite"
          >
            <source
              src="/videos/tv_dgrade_telemundo.mp4"
              type="video/mp4"
            />
            Tu navegador no puede reproducir este video.{" "}
            <a
              className="underline"
              href="/videos/tv_dgrade_telemundo.mp4"
            >
              Abre el reportaje.
            </a>
          </video>
        </div>

        <div className="pt-1 text-neutral-950">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#e9661b]">
            Una historia real
          </p>
          <h2
            id="video-story-title"
            className="max-w-xl text-4xl font-medium leading-tight tracking-tight sm:text-5xl"
          >
            Una segunda oportunidad frente a la crueldad
          </h2>
          <p className="mt-5 text-base leading-relaxed sm:text-lg">
            Este reportaje de Telemundo cuenta el rescate de un perro cubierto
            de aceite y el apoyo de D’grade durante su limpieza. Una historia
            difícil que también habla de compasión y de actuar frente al
            maltrato animal.
          </p>
          <p className="mt-4 text-base leading-relaxed text-neutral-700 sm:text-lg">
            Fue una situación excepcional. D’grade está desarrollado para
            superficies lavables y no debe aplicarse sobre animales. Su cuidado
            debe quedar en manos de profesionales veterinarios y de rescate.
          </p>
        </div>
      </div>
    </section>
  );
}
