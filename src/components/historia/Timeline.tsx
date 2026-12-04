/**
 * Timeline.tsx — Componente da página /historia
 *
 * Linha do tempo da trajetória dos maestros da Banda Municipal José Ângelo Vaz.
 * Cada item exibe: ordem/período de regência, nome do maestro, descrição e foto opcional.
 *
 * TODO: implementar animação de entrada progressiva (Intersection Observer).
 * TODO: adicionar <Image> real quando as fotos históricas estiverem disponíveis.
 */

import SectionTitle from "@/components/ui/SectionTitle";
import Container from "@/components/ui/Container";
import type { HistoryEntry } from "@/types/history";

type TimelineProps = {
  items: HistoryEntry[];
};

export default function Timeline({ items = [] }: TimelineProps) {
  return (
    <Container as="section" aria-label="Linha do tempo dos maestros da banda">
      <SectionTitle subtitle="Os maestros que construíram nossa música e tradição">
        Nossa Trajetória
      </SectionTitle>

      {/* Lista de maestros */}
      <ol
        className="relative mt-10 space-y-0"
        aria-label="Trajetória dos maestros da banda"
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li
              key={item.id}
              className="relative pl-8 md:pl-0 md:grid md:grid-cols-[13rem_1rem_1fr] md:gap-x-8 md:items-stretch"
            >
              {/* ---- Ordem / Período de regência ---- */}
              <div className="flex items-center gap-4 md:flex-col md:items-end md:pt-0.5 md:text-right">
                <span className="font-heading text-lg font-bold leading-snug text-accent md:text-xl">
                  {item.decade}
                </span>
              </div>

              {/* ---- Linha vertical e marcador (desktop) ---- */}
              <div
                className="hidden md:flex md:flex-col md:items-center"
                aria-hidden="true"
              >
                <span className="mt-1.5 h-4 w-4 shrink-0 rounded-full border-2 border-accent bg-background" />
                {!isLast && <span className="w-px flex-1 bg-border" />}
              </div>

              {/* ---- Linha vertical e marcador (mobile) ---- */}
              <div
                className="absolute bottom-0 left-0 top-1.5 flex w-4 flex-col items-center md:hidden"
                aria-hidden="true"
              >
                <span className="h-4 w-4 shrink-0 rounded-full border-2 border-accent bg-background" />
                {!isLast && <span className="w-px flex-1 bg-border" />}
              </div>

              {/* ---- Conteúdo (leitura confortável com max-w-prose) ---- */}
              <div className={isLast ? "pb-2" : "pb-12"}>
                <h3 className="font-heading text-xl font-semibold leading-snug text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-prose text-base leading-relaxed text-muted">
                  {item.description}
                </p>

                {/* Foto histórica (opcional) */}
                {item.imageUrl && (
                  <div className="mt-4 max-w-prose overflow-hidden rounded-lg border border-border">
                    {/* TODO: substituir por <Image> real quando as fotos históricas estiverem disponíveis */}
                    <div
                      className="flex h-48 items-center justify-center bg-surface px-4 text-center text-sm text-muted"
                      aria-label={item.imageAlt ?? undefined}
                    >
                      📷 {item.imageAlt}
                    </div>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </Container>
  );
}