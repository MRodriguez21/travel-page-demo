import { Button, Card, CardBody } from "@heroui/react";
import { Container } from "./Container";
import { FadeIn } from "./FadeIn";

export function FinalCtaSection() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <FadeIn>
          <Card className="overflow-hidden border border-[#cec0aa] bg-gradient-to-r from-[#5f6f44] via-[#78875f] to-[#aa9f86] shadow-[0_30px_70px_-48px_rgba(67,54,39,0.55)]">
            <CardBody className="relative space-y-6 p-7 text-center sm:p-11">
              <div className="absolute inset-0 opacity-30 grain-layer" />
              <h2 className="relative mx-auto max-w-3xl text-3xl font-semibold tracking-tight text-[#faf6ef] sm:text-4xl">
                Tu próximo viaje empieza hoy, con precio claro y plan simple.
              </h2>
              <p className="relative mx-auto max-w-2xl text-base leading-7 text-[#f1ebdf]">
                Cuéntanos destino, fechas y presupuesto. En menos de 24h te
                enviamos opciones reales para viajar bien, sin pagar de más y
                sin complicaciones.
              </p>
              <div className="relative flex flex-col justify-center gap-3 sm:flex-row">
                <Button
                  radius="full"
                  className="bg-[#f8f4ec] px-8 font-semibold text-[#3e3a33]"
                >
                  Cotizar mi viaje
                </Button>
                <Button
                  radius="full"
                  variant="bordered"
                  className="border-[#e1d8c8] px-8 text-[#f7f2e8]"
                >
                  Hablar con asesor
                </Button>
              </div>
            </CardBody>
          </Card>
        </FadeIn>
      </Container>
    </section>
  );
}
