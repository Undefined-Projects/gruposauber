"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const slides = [
  { image: "/img/HeroImg.png", alt: "Productos D'grade y Sarriclean" },
  { placeholder: "Añade aquí la imagen principal 2" },
  { placeholder: "Añade aquí la imagen principal 3" },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative isolate min-h-dvh overflow-hidden bg-[#777] text-white">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={activeSlide}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.8, ease: "easeInOut" }}
          >
            {slides[activeSlide].image ? (
              <Image
                src={slides[activeSlide].image}
                alt={slides[activeSlide].alt}
                fill
                priority={activeSlide === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-gradient-to-b from-[#000000] via-[#656565] to-[#3e3e3e] p-8">
                <div className="flex h-[70%] w-[86%] items-center justify-center rounded-xl border border-dashed border-white/40 bg-black/10 text-center text-sm text-white/75 sm:h-[76%] sm:w-[76%] sm:text-base">
                  {slides[activeSlide].placeholder}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,18,18,0.58)_0%,rgba(18,18,18,0.36)_52%,rgba(18,18,18,0.48)_100%),linear-gradient(0deg,rgba(18,18,18,0.32)_0%,transparent_48%,rgba(18,18,18,0.2)_100%)]" />
      </div>

      <div className="mx-auto flex min-h-dvh w-full max-w-[1800px] items-end px-6 pb-32 pt-28 sm:px-10 sm:pb-36 lg:px-[12.3%] lg:pb-[10.5rem]">
        <motion.div
          className="max-w-[720px]"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h1 className="text-[clamp(3.5rem,7.1vw,7.5rem)] font-light leading-[0.98] tracking-[-0.045em]">
            Entender la grasa.
            <br />
            Limpiarla <span className="italic text-[#ff995f]">mejor.</span>
          </h1>

          <p className="mt-6 max-w-[680px] text-lg leading-snug text-white/95 sm:mt-8 sm:text-xl lg:text-[1.7rem]">
            <span className="font-medium text-[#ff995f]">D’grade</span> es un
            desengrasante profesional desarrollado para remover grasa, aceite y
            suciedad adherida en superficies lavables, con un enfoque técnico y
            responsable.
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-8">
            <motion.a
              href="#productos"
              whileHover={reduceMotion ? undefined : { y: -2, scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#ff771d] px-8 text-xl font-medium text-white transition-colors hover:bg-[#f5670c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:min-h-16 sm:px-9 sm:text-2xl"
            >
              Ver productos
            </motion.a>
            <motion.a
              href="#contacto"
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-md border-2 border-[#ff771d] px-5 text-base font-medium text-[#ffb27f] transition-colors hover:bg-[#ff771d]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:min-h-16 sm:px-6 sm:text-lg"
            >
              <Image
                src="/svg/wppSVG.svg"
                alt=""
                width={25}
                height={25}
                aria-hidden="true"
              />
              Hablar con el equipo
            </motion.a>
          </div>
        </motion.div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2"
        role="group"
        aria-label="Seleccionar imagen del hero"
      >
        {slides.map((slide, index) => (
          <button
            key={slide.image ?? slide.placeholder}
            type="button"
            aria-label={`Mostrar imagen ${index + 1}`}
            aria-pressed={activeSlide === index}
            onClick={() => setActiveSlide(index)}
            className={`size-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
              activeSlide === index
                ? "bg-white"
                : "bg-white/60 hover:bg-white/85"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
