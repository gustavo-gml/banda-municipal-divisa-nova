/**
 * JoinTeaser.js
 *
 * Seção 6 da Home: chamada para novos músicos ingressarem na banda.
 * Bloco de destaque com texto motivacional + CTA para /faca-parte.
 *
 * TODO: adicionar uma foto real de ensaio/músico como fundo ou imagem lateral.
 * TODO: substituir o texto pelo conteúdo do Prismic (campo "chamada de recrutamento").
 */

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const beneficios = [
  {
    text: "Ensino gratuito",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="m2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Z" />
        <path d="M6.5 11v4.5c3.1 2.2 7.9 2.2 11 0V11M21.5 9v6" />
      </svg>
    ),
  },
  {
    text: "Comunidade acolhedora",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19v-1.5A5.5 5.5 0 0 1 9 12a5.5 5.5 0 0 1 5.5 5.5V19M16 5.5a3 3 0 0 1 0 5.8M17 13a5 5 0 0 1 3.5 4.8V19" />
      </svg>
    ),
  },
  {
    text: "Repertório diversificado",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
];

export default function JoinTeaser() {
  return (
    <section
      id="faca-parte"
      aria-label="Participe da Banda Municipal"
      className="home-section border-t border-border/70 bg-background py-12 md:py-16"
    >
      <Container>
        <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-surface px-6 py-9 shadow-sm sm:px-8 md:grid md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-10 md:px-10 md:py-12 lg:px-14 lg:py-14">
          <div
            aria-hidden="true"
            className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-accent/10"
          />

          <div className="relative max-w-lg">
            <div
              aria-hidden="true"
              className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 font-heading text-2xl text-accent"
            >
              𝄞
            </div>

            <h2 className="font-heading text-3xl leading-tight font-bold text-foreground sm:text-4xl lg:text-5xl">
              Faça Parte da Nossa Banda!
            </h2>

            <div
              aria-hidden="true"
              className="mt-5 h-1 w-12 rounded-full bg-accent"
            />
          </div>

          <div className="relative mt-8 rounded-2xl border border-border/80 bg-surface p-5 shadow-sm sm:p-6 md:mt-0 lg:p-8">
            <p className="text-base leading-7 text-muted sm:text-lg sm:leading-8">
              A Banda Municipal José Ângelo Vaz está com inscrições abertas para novos
              músicos. Não é necessário experiência prévia — oferecemos formação completa
              e gratuita a moradores de Divisa Nova.
            </p>

            <ul
              className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3 md:grid-cols-1 xl:grid-cols-3"
              role="list"
            >
              {beneficios.map(({ icon, text }) => (
                <li
                  key={text}
                  className="flex min-h-[4.5rem] items-center gap-3 rounded-xl border border-border bg-background/70 px-4 py-3"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent"
                  >
                    {icon}
                  </span>
                  <span className="text-sm leading-snug font-medium text-foreground">
                    {text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button
                href="/faca-parte"
                variant="primary"
                size="lg"
                className="min-h-12 rounded-xl px-7 py-3"
              >
                Saiba Como Ingressar
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
