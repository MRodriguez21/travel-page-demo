import { Button } from "@heroui/react";
import { Container } from "./Container";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#d6c8b3]/85 bg-[#f7f1e4]/90 backdrop-blur-xl">
      <Container>
        <nav className="flex h-[4.5rem] items-center justify-between">
          <a
            href="#"
            className="text-base font-semibold tracking-[0.02em] text-[#343026]"
          >
            SunTravel
          </a>
          <div className="hidden items-center gap-8 text-sm text-[#675d50] md:flex">
            <a href="#paquetes" className="transition hover:text-[#2f2b24]">
              Paquetes
            </a>
            <a
              href="#como-funciona"
              className="transition hover:text-[#2f2b24]"
            >
              Cómo funciona
            </a>
            <a href="#beneficios" className="transition hover:text-[#2f2b24]">
              Beneficios
            </a>
            <a href="#testimonios" className="transition hover:text-[#2f2b24]">
              Reseñas
            </a>
            <a href="#faq" className="transition hover:text-[#2f2b24]">
              FAQ
            </a>
          </div>
          <Button
            size="sm"
            radius="full"
            className="bg-[#5e6f43] px-5 text-sm font-semibold text-[#f8f5ef] shadow-[0_10px_20px_-16px_rgba(63,75,45,0.9)]"
          >
            Ver paquetes
          </Button>
        </nav>
      </Container>
    </header>
  );
}
