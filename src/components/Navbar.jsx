"use client";

import Image from "next/image";
import Link from "next/link";

export default function Navbar({ variant = "dark" }) {
  const isLight = variant === "light";

  return (
    <header
      className={
        isLight
          ? "relative z-20 border-b border-neutral-100 bg-white text-neutral-900"
          : "absolute inset-x-0 top-0 z-20"
      }
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-[72px] w-full max-w-[1920px] items-center justify-between px-5 sm:h-[76px] sm:px-10"
      >
        <Link href="/" aria-label="Grupo Sauber, inicio" className="shrink-0">
          <Image
            src="/img/sauber_logo.png"
            alt=""
            width={38}
            height={26}
            priority
            className="h-[26px] w-[38px] object-contain"
          />
        </Link>

        <div
          className={`absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 text-sm font-medium sm:flex lg:gap-16 ${
            isLight ? "text-neutral-800" : "text-white"
          }`}
        >
          <Link className="transition-opacity hover:opacity-75" href="/">
            Inicio
          </Link>
          <Link
            className="transition-opacity hover:opacity-75"
            href="/#productos"
          >
            Productos
          </Link>
          <Link
            className="transition-opacity hover:opacity-75"
            href="/#about"
          >
            Sobre D’grade
          </Link>
        </div>

        <Link
          href="/#productos"
          className="inline-flex h-9 items-center justify-center rounded-md bg-[#ff771d] px-4 text-sm font-medium text-white transition-colors hover:bg-[#f5670c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Comprar
        </Link>
      </nav>
    </header>
  );
}
