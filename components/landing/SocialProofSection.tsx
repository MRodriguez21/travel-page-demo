import { Container } from "./Container";
import { FadeIn } from "./FadeIn";

const brands = [
  "Tripadvisor",
  "Google Reviews",
  "Skyscanner",
  "Booking",
  "Travel Weekly",
];

export function SocialProofSection() {
  return (
    <section className="pb-14 sm:pb-18">
      <Container>
        <FadeIn>
          <p className="text-center text-xs uppercase tracking-[0.18em] text-[#7f7566]">
            Miles de viajeros ya reservaron con tranquilidad
          </p>
          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {brands.map((brand) => (
              <div
                key={brand}
                className="flex h-12 items-center justify-center rounded-xl border border-[#ddd2c0] bg-[#fbf8f2] text-sm font-medium text-[#655c50]"
              >
                {brand}
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              "+97% satisfacción general",
              "Respuesta de soporte en menos de 5 minutos",
              "Pagos flexibles y condiciones transparentes",
            ].map((item) => (
              <p
                key={item}
                className="rounded-full border border-[#d7ccb9] bg-[#f9f5ed] px-4 py-2 text-center text-xs text-[#6b6256]"
              >
                {item}
              </p>
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
