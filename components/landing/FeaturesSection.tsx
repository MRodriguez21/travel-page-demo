import { Button, Card, CardBody, Chip } from "@heroui/react";
import { Container } from "./Container";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";
import { motion } from "framer-motion";

const features = [
  {
    title: "Punta Cana Relax",
    description: "5 días · playa todo incluido · ideal parejas",
    price: "Desde USD 699",
    badge: "Más reservado",
  },
  {
    title: "Cancún en Familia",
    description: "6 días · actividades + hotel · ideal familia",
    price: "Desde USD 749",
    badge: "Ideal familia",
  },
  {
    title: "Cartagena Escapada",
    description: "4 días · ciudad + playa · salida rápida",
    price: "Desde USD 489",
    badge: "Escapada",
  },
  {
    title: "Río de Janeiro Vibra",
    description: "5 días · vistas + cultura local · amigos",
    price: "Desde USD 639",
    badge: "Oferta",
  },
];

export function FeaturesSection() {
  return (
    <section id="paquetes" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Paquetes destacados"
          title="Destinos increíbles con precios que sí se sienten alcanzables"
          description="Combinamos buena planificación, alojamiento confiable y actividades clave para que viajes bien sin complicarte ni gastar de más."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <FadeIn key={feature.title} delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.24 }}
              >
                <Card className="h-[380px] overflow-hidden border border-[#d9ceb9] bg-[#fbf8f2] shadow-[0_20px_50px_-32px_rgba(64,50,35,0.55)]">
                  <CardBody className="flex h-full flex-col p-0">
                    <div className="h-34 bg-gradient-to-br from-[#617046] via-[#879569] to-[#c1b092] p-5">
                      <Chip
                        radius="full"
                        variant="flat"
                        className="inline-flex w-fit whitespace-nowrap border border-white/25 bg-white/20 px-4 py-1.5 text-sm font-medium uppercase leading-none tracking-[0.06em] text-[#faf6ef]"
                      >
                        {feature.badge}
                      </Chip>
                    </div>
                    <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                      <h3 className="text-xl font-semibold text-[#2f2b24]">
                        {feature.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-[#655c50]">
                        {feature.description}
                      </p>
                      <p className="mt-3 text-sm font-semibold text-[#4f573f]">
                        {feature.price}
                      </p>
                      <div className="mt-auto flex justify-center pt-4">
                        <Button
                          radius="full"
                          variant="bordered"
                          className="w-full max-w-[220px] border-[#b8ab98] text-[#564d42]"
                        >
                          Ver paquete
                        </Button>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
