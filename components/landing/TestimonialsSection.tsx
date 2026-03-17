import { Avatar, Card, CardBody } from "@heroui/react";
import { Container } from "./Container";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

const testimonials = [
  {
    name: "Lucía y Martín",
    role: "Viaje en pareja",
    quote:
      "Queríamos viajar sin gastar de más y salió perfecto. Todo estuvo ordenado, con costos claros y cero sorpresas.",
  },
  {
    name: "Carla Benítez",
    role: "Mamá viajera",
    quote:
      "Viajamos en familia y nos simplificaron todo: vuelos, hotel, traslados y actividades. Ahorramos tiempo y dinero.",
  },
  {
    name: "Grupo Norte",
    role: "Viaje con amigos",
    quote:
      "Reservar fue rapidísimo y nos ayudaron a ajustar el plan al presupuesto del grupo. Muy recomendado para escapadas sin estrés.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonios" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Prueba social"
          title="Personas reales que viajaron mejor pagando lo justo"
          description="Reseñas verificadas que destacan organización, buena atención y excelente relación calidad-precio."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <FadeIn key={testimonial.name} delay={index * 0.1}>
              <Card className="h-full border border-[#d8ccb9] bg-[#fbf8f2] shadow-[0_20px_40px_-32px_rgba(71,58,42,0.65)]">
                <CardBody className="space-y-5 p-6">
                  <p className="text-base leading-7 text-[#554c41]">
                    “{testimonial.quote}”
                  </p>
                  <div className="flex items-center gap-3">
                    <Avatar
                      name={testimonial.name}
                      className="bg-[#77835f]/20 text-[#5f694a]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#2f2b24]">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-[#7a705f]">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
