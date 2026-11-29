const questions = [
  {
    question: "¿Cómo se usa D’grade?",
    answer:
      "Úsalo únicamente en superficies lavables y sigue la dilución indicada para cada tarea. Deja actuar el tiempo recomendado, talla con acción controlada y retira los residuos con agua o un paño húmedo según el protocolo.",
  },
  {
    question: "¿Cuánto tiempo debo dejarlo actuar?",
    answer:
      "La guía de aplicación contempla de 2 a 10 minutos, de acuerdo con el nivel de suciedad. Considera también la dilución y las instrucciones del producto y de la superficie.",
  },
  {
    question: "¿D’grade es un desinfectante?",
    answer:
      "No. D’grade es un producto de limpieza y desengrase previo. Si necesitas desinfectar, primero limpia la superficie y después usa un desinfectante autorizado siguiendo sus instrucciones.",
  },
  {
    question: "¿En qué superficies puedo usarlo?",
    answer:
      "D’grade está pensado para superficies lavables. La compatibilidad depende del material y del método de aplicación; revisa las indicaciones del producto y prueba primero en una zona poco visible.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-[#f4f4f4] px-5 py-12 sm:px-10 sm:py-16"
    >
      <div className="mx-auto max-w-[1010px]">
        <header className="mb-8 text-center sm:mb-10">
          <h2
            id="faq-title"
            className="text-3xl font-medium tracking-tight text-neutral-950 sm:text-4xl"
          >
            Preguntas frecuentes
          </h2>
          <p className="mt-2 text-sm text-neutral-700">
            ¿No encuentras la respuesta?{" "}
            <a
              className="font-semibold text-neutral-950 underline underline-offset-2"
              href="#contacto"
            >
              Contáctanos
            </a>
          </p>
        </header>

        <div>
          {questions.map((item) => (
            <details
              key={item.question}
              className="group border-t border-neutral-300 last:border-b"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-4 text-sm font-medium text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff771d] [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="size-4 shrink-0 transition-transform group-open:rotate-180"
                >
                  <path
                    d="m3 6 5 5 5-5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                </svg>
              </summary>
              <p className="max-w-[850px] pb-4 pr-8 text-sm leading-relaxed text-neutral-700">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
