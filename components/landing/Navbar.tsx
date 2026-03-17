import { Button } from "@heroui/react";
import { Container } from "./Container";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#59683e]/45 bg-[#6f7f52]/95 backdrop-blur-xl">
      <Container>
        <nav className="flex h-[4.5rem] items-center justify-between">
          <a
            href="#"
            className="text-xl font-semibold tracking-[0.015em] text-[#f8f4ea]"
          >
            SunTravel
          </a>
          <div className="hidden items-center gap-8 text-base font-semibold text-[#f0e9da] md:flex">
            <a href="#paquetes" className="transition hover:text-white">
              Paquetes
            </a>
            <a href="#como-funciona" className="transition hover:text-white">
              Cómo funciona
            </a>
            <a href="#beneficios" className="transition hover:text-white">
              Beneficios
            </a>
            <a href="#testimonios" className="transition hover:text-white">
              Reseñas
            </a>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
          </div>
          {/* <Button
            size="sm"
            radius="full"
            className="bg-[#f2ebdd] px-5 text-sm font-semibold text-[#4d5d34] shadow-[0_10px_20px_-16px_rgba(41,52,28,0.7)]"
          >
            Ver paquetes
          </Button> */}
        </nav>
      </Container>
    </header>
  );
}
