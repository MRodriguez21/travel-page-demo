import { Button, Chip } from "@heroui/react";
import { Container } from "./Container";
import { FadeIn } from "./FadeIn";

export function ExperientialSection() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="absolute inset-0 -z-10 bg-[#e8dfcf]" />
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 bg-gradient-to-l from-[#6f7a57]/20 to-transparent lg:block" />
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <FadeIn>
            <div className="space-y-5">
              <Chip
                radius="full"
                variant="flat"
                className="border border-[#7a8662]/35 bg-[#7a8662]/15 px-4 text-xs tracking-[0.15em] text-[#4f573f]"
              >
                INSPIRACIÓN DE VIAJE
              </Chip>
              <h2 className="text-3xl font-semibold tracking-tight text-[#2f2b24] sm:text-4xl">
                Imagina tu próxima escapada: nosotros nos encargamos de que todo
                salga bien.
              </h2>
              <p className="max-w-xl text-base leading-7 text-[#5d554b] sm:text-lg">
                Más descanso, más momentos lindos y menos estrés logístico.
                Organizamos ruta, reservas y soporte para que solo te concentres
                en disfrutar.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  radius="full"
                  className="bg-[#5f694a] px-8 font-semibold text-[#f8f5ef]"
                >
                  Ver escapadas
                </Button>
                <Button
                  radius="full"
                  variant="bordered"
                  className="border-[#9b8f7c] px-8 text-[#5d554b]"
                >
                  Armar viaje a medida
                </Button>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="overflow-hidden rounded-[2rem] border border-[#cabda8] bg-[#f8f4ec] p-5 shadow-[0_20px_70px_-35px_rgba(67,56,41,0.5)]">
              <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#62704d] via-[#7f8d64] to-[#a8a089] p-7 text-[#f8f5ef]">
                <div className="absolute inset-0 opacity-30 grain-layer" />
                <p className="relative text-xs uppercase tracking-[0.2em] text-[#f0eadf]">
                  Próxima salida destacada
                </p>
                <h3 className="relative mt-3 text-2xl font-semibold leading-tight">
                  Bariloche Aventura · 6 días
                </h3>
                <p className="relative mt-4 max-w-sm text-sm text-[#f3eee6]">
                  Naturaleza, excursiones y tiempo libre con itinerario
                  equilibrado para viajar cómodo en pareja, familia o amigos.
                </p>
                <div className="relative mt-7 grid grid-cols-3 gap-3 text-center text-[#f8f5ef]">
                  <div className="rounded-xl border border-white/30 bg-white/10 p-3">
                    <p className="text-xl font-semibold">8</p>
                    <p className="text-[11px] uppercase tracking-[0.12em]">
                      salidas
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/30 bg-white/10 p-3">
                    <p className="text-xl font-semibold">4.9</p>
                    <p className="text-[11px] uppercase tracking-[0.12em]">
                      rating
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/30 bg-white/10 p-3">
                    <p className="text-xl font-semibold">Desde</p>
                    <p className="text-[11px] uppercase tracking-[0.12em]">
                      USD 559
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
