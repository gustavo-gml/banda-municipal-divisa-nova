
"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const imagens = [
  {
    src: "/images/bandaa1.png",
    alt: "Integrantes da Banda Municipal José Ângelo Vaz",
  },
  {
    src: "/images/banda4.jpg",
    alt: "Registro da Banda Municipal José Ângelo Vaz",
  },
  {
    src: "/images/banda2.jpeg",
    alt: "Apresentação da Banda Municipal José Ângelo Vaz",
  },
  {
    src: "/images/banda3.jpg",
    alt: "Lugar Banda Municipal José Ângelo Vaz",
  },
];

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export default function HeroBanner() {
  const [atual, setAtual] = useState(0);
  const intervaloRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const reduzirMovimento = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  useEffect(() => {
    if (reduzirMovimento) return;

    intervaloRef.current = setInterval(() => {
      setAtual((valor) => (valor + 1) % imagens.length);
    }, 5000);

    return () => {
      if (intervaloRef.current !== null) {
        clearInterval(intervaloRef.current);
        intervaloRef.current = null;
      }
    };
  }, [reduzirMovimento]);

  function anterior() {
    setAtual((valor) => (valor - 1 + imagens.length) % imagens.length);
  }

  function proxima() {
    setAtual((valor) => (valor + 1) % imagens.length);
  }

  return (
    <section
      aria-label="Apresentação da Banda Municipal"
      aria-roledescription="carrossel"
      className="hero-institutional relative flex min-h-[600px] items-center overflow-hidden bg-[#101820] md:min-h-[680px] lg:min-h-[720px]"
    >

      {/* FOTOGRAFIAS EM TELA CHEIA */}
      {imagens.map((imagem, indice) => (
        <Image
          key={imagem.src}
          src={imagem.src}
          alt={imagem.alt}
          fill
          priority={indice === 0}
          sizes="100vw"
          className={`absolute inset-0 object-cover object-center transition-opacity duration-1000 ${indice === atual ? "opacity-100" : "opacity-0"}`}
          aria-hidden={indice !== atual}
        />
      ))}

      {/* DESFOQUE LOCALIZADO ATRÁS DOS TEXTOS */}
      <div
        aria-hidden="true"
        className="hero-text-focus pointer-events-none absolute inset-y-0 left-0 z-[1] w-[85%]"
      />

      {/* ESCURECIMENTO GERAL */}
      <div
        aria-hidden="true"
        className="hero-overlay pointer-events-none absolute inset-0 z-[2] bg-black/20"
      />

      {/* NAVEGAÇÃO LATERAL */}
      <button
        type="button"
        onClick={anterior}
        aria-label="Fotografia anterior"
        className="touch-target absolute left-3 top-1/2 z-20 flex -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-black/35 text-3xl font-light leading-none text-white/95 backdrop-blur-sm transition-colors duration-200 hover:border-white/60 hover:bg-black/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0B040] sm:left-5"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={proxima}
        aria-label="Próxima fotografia"
        className="touch-target absolute right-3 top-1/2 z-20 flex -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-black/35 text-3xl font-light leading-none text-white/95 backdrop-blur-sm transition-colors duration-200 hover:border-white/60 hover:bg-black/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0B040] sm:right-5"
      >
        ›
      </button>

      {/* CONTEÚDO SOBRE A FOTOGRAFIA */}
      <div className="relative z-10 w-full max-w-none px-14 sm:px-16 lg:px-16 xl:px-24">
        <div className="max-w-4xl py-24 text-left sm:py-28 lg:py-32">



          {/* IDENTIFICAÇÃO */}
          <div className="mb-6 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="text-4xl text-[#E0B040]"
            >
              𝄞
            </span>

            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E0B040]">
              Tradição · Cultura · História
            </span>
          </div>

          {/* TÍTULO PRINCIPAL */}
          <h1 className="max-w-4xl font-heading text-4xl font-bold leading-[1.1] text-white drop-shadow-lg sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            Banda Municipal
            <br />
            José Ângelo Vaz
          </h1>

          {/* DESCRIÇÃO */}
          <p className="mt-7 max-w-2xl text-base font-medium leading-relaxed text-white drop-shadow-md sm:text-lg md:text-xl">
            Uma história que se conta através da música.
            Tradição e cultura de Divisa Nova – MG.
          </p>

          {/* IDENTIDADE INSTITUCIONAL */}
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E0B040] sm:text-sm">
            Divisa Nova · Minas Gerais · Desde 1982
          </p>

          {/* BOTÕES */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">

            <Button
              href="/historia"
              size="lg"
              variant="ghost"
              className="min-h-12 rounded-md border border-white/55 !bg-[#14284B]/30 px-7 py-3 !text-white backdrop-blur-sm transition-colors duration-200 [.hero-institutional_&[href='/agenda']]:rounded-md [.hero-institutional_&[href='/agenda']]:!border-white/55 [.hero-institutional_&[href='/agenda']]:!bg-[#14284B]/30 [.hero-institutional_&[href='/agenda']]:!text-white [.hero-institutional_&[href='/agenda']]:px-7 [.hero-institutional_&[href='/agenda']]:py-3 [.hero-institutional_&[href='/agenda']:hover]:!border-white/80 [.hero-institutional_&[href='/agenda']:hover]:!bg-white/15 [.hero-institutional_&[href='/agenda']:hover]:!text-white hover:border-white/80 hover:!bg-white/15 hover:!text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0B040]"
            >
              Conheça nossa história
            </Button>

            <Button
              href="/agenda"
              size="lg"
              variant="ghost"
              className="min-h-12 rounded-md border border-white/55 !bg-[#14284B]/30 px-7 py-3 !text-white backdrop-blur-sm transition-colors duration-200 [.hero-institutional_&[href='/agenda']]:rounded-md [.hero-institutional_&[href='/agenda']]:!border-white/55 [.hero-institutional_&[href='/agenda']]:!bg-[#14284B]/30 [.hero-institutional_&[href='/agenda']]:!text-white [.hero-institutional_&[href='/agenda']]:px-7 [.hero-institutional_&[href='/agenda']]:py-3 [.hero-institutional_&[href='/agenda']:hover]:!border-white/80 [.hero-institutional_&[href='/agenda']:hover]:!bg-white/15 [.hero-institutional_&[href='/agenda']:hover]:!text-white hover:border-white/80 hover:!bg-white/15 hover:!text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0B040]"
            >
              Próximas apresentações
            </Button>

          </div>
        </div>
      </div>

      {/* CONTROLES INFERIORES */}
      <div className="absolute bottom-5 left-0 right-0 z-20">
        <Container>
          <div className="flex items-center justify-between gap-4">



          </div>
        </Container>
      </div>

      {/* INDICADORES CENTRALIZADOS */}
      <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2">
        <div
          role="group"
          aria-label="Selecionar fotografia"
          className="flex items-center gap-0"
        >
          {imagens.map((imagem, indice) => (
            <button
              key={imagem.src}
              type="button"
              onClick={() => setAtual(indice)}
              aria-label={`Mostrar fotografia ${indice + 1} de ${imagens.length}`}
              aria-current={atual === indice ? "true" : undefined}
              className="touch-target flex items-center justify-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ease-out ${atual === indice ? "w-6 bg-[#E0B040]" : "w-1.5 bg-white/65"}`}
              />
            </button>
          ))}
        </div>
      </div>

    </section>
  );
}
