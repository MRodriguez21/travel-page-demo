import { Button, Card, CardBody, Chip } from "@heroui/react";
import { Container } from "./Container";
import { FadeIn } from "./FadeIn";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-18 pt-14 sm:pb-24 sm:pt-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_0%,_rgba(111,128,81,0.26),_transparent_48%)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#fcf8f0] via-[#f7f1e4] to-[#f0e8d8]" />

      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <FadeIn>
            <div>
              <Chip
                className="border border-[#839061]/30 bg-[#758455]/12 px-4 py-1 text-sm leading-none text-[#5c6942]"
                radius="full"
                variant="flat"
              >
                Viajes bien organizados y al mejor valor
              </Chip>
              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-[#2f2b24] sm:text-5xl lg:text-6xl">
                Disfruta más, paga menos, viaja mejor.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-[#5f5548] sm:text-lg">
                Descubre destinos increíbles con paquetes accesibles,
                itinerarios claros y acompañamiento humano en cada paso. Tú
                eliges la experiencia; nosotros te simplificamos todo.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  radius="full"
                  className="bg-[#5e6f43] px-8 text-sm font-semibold text-[#f8f5ef]"
                >
                  Ver paquetes
                </Button>
                <Button
                  radius="full"
                  variant="bordered"
                  className="border-[#b5a995] px-8 text-sm text-[#5f5548]"
                >
                  Cotizar viaje
                </Button>
              </div>

              <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
                {[
                  { value: "+18k", label: "viajeros satisfechos" },
                  { value: "62", label: "destinos disponibles" },
                  { value: "4.8/5", label: "reseñas verificadas" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#d7cab4] bg-[#fbf8f1] p-4 shadow-[0_18px_35px_-24px_rgba(83,69,51,0.38)]"
                  >
                    <p className="text-xl font-semibold text-[#3b362e]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#7b705e]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <Card className="overflow-hidden border border-[#d6cab6] bg-[#f9f4ea] shadow-[0_35px_90px_-50px_rgba(74,60,43,0.55)]">
              <CardBody className="space-y-5 p-0">
                <div className="relative overflow-hidden rounded-b-[2rem] bg-gradient-to-br from-[#5f6f45] via-[#7a8a5f] to-[#b8ac91] p-7 sm:p-8">
                  <div className="absolute inset-0 opacity-30 grain-layer" />
                  <p className="relative text-xs uppercase tracking-[0.2em] text-[#efe9de]">
                    Plan recomendado
                  </p>
                  <div className="relative mt-3 space-y-2">
                    <h3 className="text-2xl font-semibold text-[#fbf8f2]">
                      Cartagena &amp; Islas · 5 días
                    </h3>
                    <p className="text-sm text-[#f2ece1]">
                      Hotel frente al mar, traslados, city tour y asistencia
                      completa para viajar cómodo sin pagar de más.
                    </p>
                  </div>
                  <div className="relative mt-6 grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-xl border border-white/30 bg-white/15 p-3">
                      <p className="text-lg font-semibold text-[#fbf8f2]">
                        4.8
                      </p>
                      <p className="text-xs text-[#f4f0e6]">rating</p>
                    </div>
                    <div className="rounded-xl border border-white/30 bg-white/15 p-3">
                      <p className="text-lg font-semibold text-[#fbf8f2]">
                        +3k
                      </p>
                      <p className="text-xs text-[#f4f0e6]">viajeros</p>
                    </div>
                    <div className="rounded-xl border border-white/30 bg-white/15 p-3">
                      <p className="text-lg font-semibold text-[#fbf8f2]">
                        Cuotas
                      </p>
                      <p className="text-xs text-[#f4f0e6]">flexibles</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 p-7 pt-2 sm:p-8 sm:pt-2">
                  <div className="flex items-center justify-between rounded-2xl border border-[#ddd2c0] bg-[#fcfaf5] px-4 py-3">
                    <p className="text-sm text-[#5a5146]">Desde</p>
                    <p className="text-xl font-semibold text-[#343029]">
                      USD 629
                    </p>
                  </div>
                  <Button
                    radius="full"
                    fullWidth
                    className="bg-[#5d6e43] text-sm font-semibold text-[#f7f4ed]"
                  >
                    Reservar este paquete
                  </Button>
                </div>
              </CardBody>
            </Card>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
