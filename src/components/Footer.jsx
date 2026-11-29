import Image from "next/image";

const navigation = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "#about" },
  { label: "Productos", href: "#productos" },
  { label: "Usos", href: "#usos" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#f4f4f4] px-5 pb-6 pt-10 sm:px-10 sm:pt-14">
      <div className="mx-auto grid max-w-[1120px] items-center gap-8 md:grid-cols-[1fr_1.1fr] md:gap-12">
        <div className="relative h-[210px] overflow-hidden sm:h-[260px]">
          <Image
            src="/img/sauber_logo.png"
            alt="Grupo Sauber"
            width={753}
            height={512}
            className="absolute -bottom-16 -left-20 w-[430px] max-w-none object-cover sm:-bottom-24 sm:-left-24 sm:w-[560px]"
          />
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-8 text-xs text-neutral-800 sm:grid-cols-3">
          <nav aria-label="Navegación del pie de página">
            <h2 className="mb-3 text-[10px] font-medium uppercase tracking-wider text-neutral-500">
              Navegación
            </h2>
            <ul className="space-y-1.5 font-medium">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a className="hover:text-[#e9661b]" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-3 text-[10px] font-medium uppercase tracking-wider text-neutral-500">
              Redes
            </h2>
            <p className="leading-relaxed">
              Instagram
              <br />
              Facebook
              <br />
              TikTok
            </p>
            <p className="mt-2 text-[10px] text-neutral-500">
              Enlaces sociales por configurar
            </p>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h2 className="mb-3 text-[10px] font-medium uppercase tracking-wider text-neutral-500">
              Contacto
            </h2>
            <a
              className="break-all font-medium hover:text-[#e9661b]"
              href="mailto:gruposauber@gmail.com"
            >
              gruposauber@gmail.com
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1120px] flex-col items-start justify-between gap-4 border-t border-neutral-300 pt-5 sm:flex-row sm:items-center">
        <p className="text-[10px] text-neutral-500">
          © {new Date().getFullYear()} Grupo Sauber
        </p>
        <div className="flex items-center gap-4">
          <Image
            src="/img/climAccelerator.png"
            alt="Climate Accelerator y Climate-KIC"
            width={110}
            height={28}
            className="h-7 w-[110px] object-contain mix-blend-multiply"
          />
          <Image
            src="/img/tecMty.png"
            alt="Tecnológico de Monterrey"
            width={82}
            height={48}
            className="h-8 w-[82px] object-contain mix-blend-multiply"
          />
        </div>
      </div>
    </footer>
  );
}
