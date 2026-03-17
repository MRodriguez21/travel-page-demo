import { Button, Card, CardBody, Chip } from "@heroui/react";
import { motion } from "framer-motion";
import { Container } from "./Container";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    step: "01",
    title: "Eliges tu paquete",
    description:
      "Seleccionas destino, fechas y tipo de viaje según tu presupuesto.",
  },
  {
    step: "02",
    title: "Personalizas detalles",
    description:
      "Ajustamos actividades, ritmo del itinerario y opciones de pago.",
  },
  {
    step: "03",
    title: "Reservas fácil",
    description:
      "Confirmas en pocos pasos con información transparente y soporte humano.",
  },
  {
    step: "04",
    title: "Disfrutas sin preocuparte",
    description: "Viajas con asistencia antes y durante toda la experiencia.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Cómo funciona"
          title="Reservar tu viaje es rápido, claro y sin fricción"
          description="Un proceso simple en 4 pasos para que aproveches precios accesibles con organización profesional."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.22 }}
              >
                <Card className="h-full min-h-[360px] border border-[#d9ceb9] bg-[#fbf8f2] shadow-[0_16px_36px_-30px_rgba(69,55,38,0.55)]">
                  <CardBody className="flex h-full flex-col space-y-4 p-5">
                    <Chip
                      radius="full"
                      variant="flat"
                      className="w-fit whitespace-nowrap border border-[#7f8d62]/30 bg-[#7a8960]/12 px-3 py-1 text-xs font-semibold leading-none text-[#566344]"
                    >
                      Paso {item.step}
                    </Chip>
                    <h3 className="text-lg font-semibold text-[#2f2b24]">
                      {item.title}
                    </h3>
                    <p className="mt-auto text-sm leading-6 text-[#645b4f]">
                      {item.description}
                    </p>
                  </CardBody>
                </Card>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-8 flex justify-center">
          <Button
            radius="full"
            className="bg-[#5e6f43] px-8 font-semibold text-[#f8f4ec]"
          >
            Empezar mi reserva
          </Button>
        </FadeIn>
      </Container>
    </section>
  );
}
