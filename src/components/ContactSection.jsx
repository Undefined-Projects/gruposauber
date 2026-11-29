"use client";

import Image from "next/image";
import { useState } from "react";

const partners = [
  {
    src: "/img/strartupChihuahua.png",
    alt: "Chihuahua's Future Starts Today",
  },
  { src: "/img/chihuahua.png", alt: "Gobierno del Estado de Chihuahua" },
  { src: "/img/tecMty.png", alt: "Tecnológico de Monterrey" },
  { src: "/img/climateKIC.png", alt: "Climate-KIC" },
];

const baseInputClass =
  "mt-1.5 w-full border bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-[#ff771d] focus:ring-2 focus:ring-[#ff771d]/20";

export default function ContactSection() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  function clearFieldError(event) {
    const { name, value } = event.currentTarget;
    const isValidEmail =
      name !== "email" ||
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

    if (value.trim() && isValidEmail) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const values = Object.fromEntries(formData.entries());
    const nextErrors = {};

    ["name", "email", "message", "source"].forEach((field) => {
      if (!String(values[field] ?? "").trim()) {
        nextErrors[field] = "Completa este campo.";
      }
    });

    if (
      values.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(values.email).trim())
    ) {
      nextErrors.email = "Escribe un correo válido.";
    }

    setErrors(nextErrors);
    setStatus(
      Object.keys(nextErrors).length
        ? "Se abrirá tu correo. Revisa los campos resaltados y completa el mensaje antes de enviarlo."
        : "Se abrirá tu aplicación de correo para que confirmes el envío.",
    );

    const subject = encodeURIComponent("Contacto desde el sitio de D’grade");
    const body = encodeURIComponent(
      `Nombre: ${values.name ?? ""}\nEmail: ${values.email ?? ""}\n\nCuéntanos sobre tu caso:\n${values.message ?? ""}\n\n¿Cómo nos conociste?: ${values.source ?? ""}`,
    );

    window.location.href = `mailto:gruposauber@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contacto"
      aria-labelledby="contact-title"
      className="bg-[#f4f4f4] px-5 py-12 sm:px-10 sm:py-16"
    >
      <div className="mx-auto grid max-w-[1050px] gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
        <div>
          <h2
            id="contact-title"
            className="text-3xl font-medium tracking-tight text-neutral-950 sm:text-4xl"
          >
            Contáctanos
          </h2>
          <p className="mt-3 max-w-[470px] text-sm leading-relaxed text-neutral-900">
            ¿No encuentras la respuesta?{" "}
            <a className="font-semibold underline" href="#faq">
              Consulta las preguntas frecuentes
            </a>{" "}
            o cuéntanos sobre tu caso. Nuestro equipo se pondrá en contacto
            contigo para ayudarte.
          </p>

          <div className="mt-8">
            <p className="mb-3 text-xs text-neutral-500">
              Con el apoyo de estas organizaciones
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {partners.map((partner) => (
                <Image
                  key={partner.src}
                  src={partner.src}
                  alt={partner.alt}
                  width={62}
                  height={48}
                  className="h-10 w-[54px] object-contain mix-blend-multiply sm:h-11 sm:w-[62px]"
                />
              ))}
              <Image
                src="/img/climAccelerator.png"
                alt="Climate Accelerator"
                width={110}
                height={28}
                className="h-7 w-[110px] object-contain mix-blend-multiply"
              />
            </div>
          </div>

          <blockquote className="mt-8 max-w-[470px] border-l-2 border-[#ff771d] pl-4 text-sm italic leading-relaxed text-neutral-600">
            <p>
              “Primero entendemos la suciedad, después aplicamos la química
              adecuada, medimos resultados y documentamos la prueba.”
            </p>
            <footer className="mt-2 not-italic text-neutral-500">
              La visión de Grupo Sauber
            </footer>
          </blockquote>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <div>
            <label
              htmlFor="contact-name"
              className="text-xs font-semibold text-neutral-800"
            >
              Nombre <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              aria-required="true"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              onChange={clearFieldError}
              placeholder="Nombre completo"
              className={`${baseInputClass} ${
                errors.name ? "border-red-500" : "border-neutral-300"
              }`}
            />
            {errors.name && (
              <p id="contact-name-error" className="mt-1 text-xs text-red-700">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="text-xs font-semibold text-neutral-800"
            >
              Email <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              inputMode="email"
              autoComplete="email"
              aria-required="true"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
              onChange={clearFieldError}
              placeholder="tuemail@gmail.com"
              className={`${baseInputClass} ${
                errors.email ? "border-red-500" : "border-neutral-300"
              }`}
            />
            {errors.email && (
              <p id="contact-email-error" className="mt-1 text-xs text-red-700">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="text-xs font-semibold text-neutral-800"
            >
              Háblanos sobre tu caso <span aria-hidden="true">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={3}
              aria-required="true"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? "contact-message-error" : undefined
              }
              onChange={clearFieldError}
              placeholder="Cuéntanos cómo podemos ayudarte..."
              className={`${baseInputClass} resize-y ${
                errors.message ? "border-red-500" : "border-neutral-300"
              }`}
            />
            {errors.message && (
              <p
                id="contact-message-error"
                className="mt-1 text-xs text-red-700"
              >
                {errors.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-source"
              className="text-xs font-semibold text-neutral-800"
            >
              ¿Cómo escuchaste sobre nosotros? <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-source"
              name="source"
              aria-required="true"
              aria-invalid={Boolean(errors.source)}
              aria-describedby={
                errors.source ? "contact-source-error" : undefined
              }
              onChange={clearFieldError}
              placeholder="Google, TikTok, LinkedIn..."
              className={`${baseInputClass} ${
                errors.source ? "border-red-500" : "border-neutral-300"
              }`}
            />
            {errors.source && (
              <p
                id="contact-source-error"
                className="mt-1 text-xs text-red-700"
              >
                {errors.source}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-[#ff771d] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#ed6711] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff771d]"
          >
            Enviar
          </button>
          <p aria-live="polite" className="min-h-5 text-xs text-neutral-600">
            {status}
          </p>
          <p className="text-xs text-neutral-500">
            También puedes escribir a{" "}
            <a
              className="underline underline-offset-2"
              href="mailto:gruposauber@gmail.com"
            >
              gruposauber@gmail.com
            </a>
            .
          </p>
        </form>
      </div>
    </section>
  );
}
