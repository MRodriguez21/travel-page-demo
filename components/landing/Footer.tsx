import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-[#d8ccb9] bg-[#efe7d8] py-8">
      <Container>
        <div className="flex flex-col gap-3 text-center text-sm text-[#6e6558] sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>
            © {new Date().getFullYear()} SunTravel. Todos los derechos
            reservados.
          </p>
          <div className="flex items-center justify-center gap-6">
            <a href="#" className="transition hover:text-[#2f2b24]">
              Términos
            </a>
            <a href="#" className="transition hover:text-[#2f2b24]">
              Privacidad
            </a>
            <a href="#" className="transition hover:text-[#2f2b24]">
              Contacto
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
