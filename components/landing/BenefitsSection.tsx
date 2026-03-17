import { Container } from "./Container";
import { FadeIn } from "./FadeIn";

const benefits = [
  {
    metric: "Precios claros",
    label:
      "Sin sorpresas de último momento: sabes qué incluye, cuánto pagas y por qué.",
  },
  {
    metric: "Planificación inteligente",
    label:
      "Itinerarios optimizados para que aproveches más el destino con mejor relación valor-precio.",
  },
  {
    metric: "Reserva simple",
    label:
      "Desde la cotización hasta el embarque, todo se gestiona en pasos claros y rápidos.",
  },
];

export function BenefitsSection() {
  return (
    <section id="beneficios" className="py-16 sm:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <FadeIn>
            <h2 className="text-3xl font-semibold tracking-tight text-[#2f2b24] sm:text-4xl">
              Viajar bien no debería ser caro ni complicado.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#5c5448] sm:text-lg">
              Diseñamos cada paquete para equilibrar precio, comodidad y
              experiencias memorables. Tú eliges destino y fechas; nosotros lo
              convertimos en un plan ordenado y confiable.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {[
                "Confirmación de reserva en menos de 24h",
                "Pagos en cuotas y pasarelas seguras",
                "Acompañamiento antes y durante el viaje",
              ].map((tag) => (
                <p
                  key={tag}
                  className="rounded-xl border border-[#d9ceb9] bg-[#fcfaf5] px-4 py-3 text-sm text-[#645b50]"
                >
                  {tag}
                </p>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.12}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {benefits.map((item) => (
                <div
                  key={item.metric}
                  className="rounded-2xl border border-[#d8ccb8] bg-[#f9f5ed] p-5 shadow-[0_16px_35px_-28px_rgba(76,62,45,0.6)]"
                >
                  <p className="text-xl font-semibold text-[#4d573e]">
                    {item.metric}
                  </p>
                  <p className="mt-2 text-sm text-[#655c50]">{item.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
