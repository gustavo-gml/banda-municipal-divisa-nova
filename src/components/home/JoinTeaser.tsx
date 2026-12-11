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
      className="home-section bg-[#14284B] py-16 text-white md:py-20 lg:py-24"
    >
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12 lg:gap-16">
          <div className="max-w-lg">
            <div
              aria-hidden="true"
              className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-accent/10 font-heading text-3xl text-accent"
            >
              𝄞
            </div>

            <h2 className="font-heading text-4xl leading-tight font-bold !text-white sm:text-5xl lg:text-6xl">
              Faça Parte da Nossa Banda!
            </h2>

            <div
              aria-hidden="true"
              className="mt-6 h-1 w-14 rounded-full bg-accent"
            />
          </div>

          <div className="rounded-xl border border-white/15 bg-white/5 p-6 text-white shadow-sm sm:p-8 lg:p-10">
            <p className="text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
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
                  className="flex min-h-[4.5rem] items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-3"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-accent/35 bg-accent/10 text-accent"
                  >
                    {icon}
                  </span>
                  <span className="text-sm leading-snug font-medium text-white">
                    {text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button
                href="/faca-parte"
                variant="ghost"
                size="lg"
                className="min-h-12 rounded-md !border-[#D4A017] !bg-[#FBF8F1] px-7 py-3 !text-[#14284B] transition-colors duration-200 hover:!border-[#E0B040] hover:!bg-[#E0B040] hover:!text-[#14284B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0B040]"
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
