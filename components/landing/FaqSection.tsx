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
    <section id="faq" className="relative py-16 sm:py-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#f6f0e4] via-[#f3ecdf] to-[#efe6d6]" />
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Todo claro antes de reservar"
          description="Respondemos las dudas más comunes sobre pagos, cambios, inclusiones y acompañamiento para que decidas con confianza."
        />
        <FadeIn className="mx-auto mt-10 max-w-4xl">
          <div className="rounded-[1.75rem] border border-[#d8ccb7] bg-[#fbf8f1]/90 p-4 shadow-[0_20px_45px_-32px_rgba(71,57,39,0.6)] sm:p-6">
            <Accordion
              variant="light"
              showDivider={false}
              itemClasses={{
                base: "mb-3 rounded-2xl border border-[#d9ccb8] bg-[#f8f3e8] px-2 shadow-[0_14px_24px_-24px_rgba(69,55,38,0.7)] transition-colors hover:bg-[#f6f0e3]",
                trigger: "py-4 px-3",
                title: "text-[15px] font-semibold text-[#2f2b24]",
                indicator: "text-[#627247]",
                content: "px-3 pb-4 text-[15px] leading-7 text-[#62594d]",
              }}
            >
              {faqs.map((faq) => (
                <AccordionItem
                  key={faq.key}
                  aria-label={faq.question}
                  title={faq.question}
                >
                  {faq.answer}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
