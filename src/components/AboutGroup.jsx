const photoPlaceholder =
  "flex items-end rounded-sm border border-white/15 p-3 text-[10px] font-medium uppercase tracking-wider text-white/80 shadow-lg sm:p-4 sm:text-xs";

export default function AboutGroup() {
  return (
    <section
      id="about"
      aria-labelledby="about-group-title"
      className="bg-[#f4f4f4] px-6 py-14 sm:px-10 sm:py-16"
    >
      <div className="mx-auto grid max-w-[1120px] items-center gap-12 md:grid-cols-[minmax(0,1fr)_310px] md:gap-16 lg:grid-cols-[minmax(0,1fr)_312px] lg:gap-24">
        <div className="max-w-[430px]">
          <p className="mb-2 text-sm font-medium text-[#f15a24]">
            Sobre Grupo Sauber
          </p>
          <div
            aria-hidden="true"
            className="mb-8 h-[7px] w-48 bg-gradient-to-r from-[#f4f4f4] via-[#ffc49f] to-[#ff6b1a]"
          />
          <h2
            id="about-group-title"
            className="max-w-[390px] text-4xl font-normal leading-[1.08] tracking-tight text-neutral-950 sm:text-[2.55rem]"
          >
            Una forma más técnica de limpiar
          </h2>
          <p className="mt-2 text-sm leading-[1.3] text-neutral-900 sm:text-[15px]">
            D’grade nació para resolver un problema cotidiano: remover grasa
            difícil sin depender únicamente de productos agresivos. En Grupo
            Sauber observamos el reto en campo, desarrollamos una solución,
            medimos resultados y mejoramos continuamente el proceso de
            limpieza.
          </p>
        </div>

        <div
          aria-label="Galería de imágenes de Grupo Sauber"
          className="mx-auto grid aspect-[1.16/1] w-full max-w-[312px] grid-cols-[1.45fr_1fr] grid-rows-[0.48fr_1fr] gap-2 md:mx-0"
        >
          <div
            role="img"
            aria-label="Placeholder para una imagen de naturaleza e industria"
            className={`${photoPlaceholder} row-span-2 bg-[linear-gradient(160deg,#87907d_0%,#475448_40%,#4a493a_68%,#243438_100%)]`}
          >
            Imagen de naturaleza
          </div>
          <div
            role="img"
            aria-label="Placeholder para una imagen de trabajo en planta"
            className={`${photoPlaceholder} bg-[linear-gradient(145deg,#697a79_0%,#26383b_52%,#111b1d_100%)]`}
          >
            Imagen de planta
          </div>
          <div
            role="img"
            aria-label="Placeholder para una imagen de limpieza automotriz"
            className={`${photoPlaceholder} bg-[linear-gradient(145deg,#6c7f80_0%,#283638_48%,#101719_100%)]`}
          >
            Imagen de limpieza
          </div>
        </div>
      </div>
    </section>
  );
}
