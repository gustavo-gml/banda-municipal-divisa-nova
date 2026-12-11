/**
 * LocationMap.tsx
 *
 * Seção 7 da Home: mapa de localização via iframe do Google Maps.
 *
 * Acessibilidade:
 * - iframe com `title` descritivo para leitores de tela
 * - `aria-label` na seção
 * - Link de fallback para abrir no Google Maps diretamente com aviso de nova aba
 */

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

const LAT = -21.507237755464534;
const LNG = -46.19127194727288;

const MAP_EMBED_URL = `https://maps.google.com/maps?q=${LAT},${LNG}&hl=pt-BR&z=17&output=embed`;

const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${LAT},${LNG}`;

export default function LocationMap() {
  return (
    <section
      id="contato"
      aria-label="Contato e localização da Banda Municipal"
      className="home-section bg-background py-12"
    >
      <Container>
        <SectionTitle subtitle="Venha nos visitar em Divisa Nova – MG">
          Onde Estamos
        </SectionTitle>

        {/* Telefone de contato */}
        <address className="mb-4 text-sm not-italic text-muted">
          <p>
            <a
              href="tel:+553599495562"
              className="transition-colors hover:text-primary"
              aria-label="Telefone: (35) 9949-5562"
            >
              <span aria-hidden="true">📞 </span>
              (35) 9949-5562
            </a>
          </p>
        </address>

        {/* Wrapper do mapa */}
        <div className="overflow-hidden rounded-xl border border-border shadow-sm">
          <iframe
            src={MAP_EMBED_URL}
            title="Mapa de localização da Banda Municipal José Ângelo Vaz em Divisa Nova, MG"
            width="100%"
            height="400"
            style={{ border: 0, display: "block" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Link de fallback para abrir no Maps */}
        <p className="mt-3 text-sm text-muted">
          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline hover:no-underline"
            aria-label="Abrir localização no Google Maps (abre em nova aba)"
          >
            Abrir no Google Maps
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </p>
      </Container>
    </section>
  );
}