import { Accordion, AccordionItem } from "@heroui/react";
import { Container } from "./Container";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

const faqs = [
  {
    key: "1",
    question: "¿Qué incluye exactamente cada paquete?",
    answer:
      "Cada paquete detalla alojamiento, traslados principales, actividades incluidas y soporte. Antes de reservar, te compartimos un resumen claro de lo incluido y lo opcional.",
  },
  {
    key: "2",
    question: "¿Puedo pagar en cuotas o por etapas?",
    answer:
      "Sí. En la mayoría de los paquetes puedes reservar con anticipo y completar el pago en cuotas. Te mostramos el cronograma antes de confirmar.",
  },
  {
    key: "3",
    question: "¿Qué pasa si necesito cambiar fechas o viajeros?",
    answer:
      "Nuestro equipo revisa opciones de cambio según disponibilidad y condiciones del paquete. Siempre te proponemos la alternativa más conveniente y transparente.",
  },
  {
    key: "4",
    question: "¿Tengo ayuda durante el viaje?",
    answer:
      "Sí. Contarás con asistencia por canales directos antes y durante el viaje para resolver dudas, imprevistos o ajustes puntuales.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Todo claro antes de reservar"
          description="Respondemos las dudas más comunes sobre pagos, cambios, inclusiones y acompañamiento para que decidas con confianza."
        />
        <FadeIn className="mx-auto mt-10 max-w-3xl">
          <Accordion
            variant="splitted"
            itemClasses={{
              base: "bg-[#fbf8f2] border border-[#d8ccb9] shadow-[0_18px_30px_-30px_rgba(68,55,40,0.75)]",
            }}
          >
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.key}
                aria-label={faq.question}
                title={faq.question}
                classNames={{
                  title: "text-[#2f2b24]",
                  content: "text-[#62594d]",
                }}
              >
                {faq.answer}
              </AccordionItem>
            ))}
          </Accordion>
        </FadeIn>
      </Container>
    </section>
  );
}
