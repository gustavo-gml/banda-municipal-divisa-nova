/**
 * HistoryTeaser.tsx
 *
 * Seção 3 da Home: prévia da história e dos maestros da banda.
 * Texto resumido + CTA "Conheça nossa História" para a página /historia.
 *
 * TODO: conteúdo real — substituir o texto estático pelo trecho oficial enviado pelo maestro (ou campo "resumo" do Prismic).
 */

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import type { HistoryEntry } from "@/types/history";

type HistoryTeaserProps = {
  history?: HistoryEntry[];
  summary?: string;
};

const DEFAULT_HISTORY_SUMMARY =
  "A Banda Municipal José Ângelo Vaz é uma instituição cultural que há gerações enriquece a vida dos moradores de Divisa Nova – MG com apresentações cívicas, retretas e formação musical, conduzida por uma linhagem de maestros dedicados à tradição da cidade.";

export default function HistoryTeaser({
  history = [],
  summary,
}: HistoryTeaserProps) {
  const totalMaestros = history.length;

  return (
    <section
      id="historia"
      aria-label="História da Banda"
      className="home-section bg-surface py-12"
    >
      <Container>
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          {/* ---- Texto ---- */}
          <div>
            <SectionTitle subtitle="Música, cultura e tradição em Divisa Nova – MG">
              Nossa História
            </SectionTitle>
            {/* TODO: conteúdo real — substituir texto provisório pelo resumo enviado pelo maestro */}
            <p className="max-w-prose text-base leading-relaxed text-muted">
              {summary ?? DEFAULT_HISTORY_SUMMARY}
            </p>
            {totalMaestros > 0 && (
              <p className="mt-3 text-sm font-medium text-foreground">
                Conheça a trajetória dos {totalMaestros} maestros que marcaram a
                história da nossa corporação.
              </p>
            )}
            <div className="mt-6">
              <Button href="/historia" variant="primary">
                Conheça nossa História
              </Button>
            </div>
          </div>

          {/* ---- Imagem / Placeholder ---- */}
          <div
            className="flex h-56 items-center justify-center rounded-xl border border-border bg-background md:h-72"
            aria-hidden="true"
          >
            {/* TODO: conteúdo real — substituir por <Image> com foto histórica real */}
            <div className="text-center">
              <div className="text-5xl text-accent">𝄞</div>
              <p className="mt-2 text-xs text-muted">Foto histórica da banda</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}