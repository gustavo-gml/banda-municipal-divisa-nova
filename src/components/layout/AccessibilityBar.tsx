/**
 * AccessibilityBar.js
 *
 * Menu flutuante de acessibilidade disponível em qualquer ponto da página.
 * O botão de abertura fica fixo no canto inferior da tela.
 * Controles (com rótulo de texto + ícone):
 *   1. Tema — alterna entre claro e escuro (via next-themes)
 *   2. Contraste — liga/desliga alto contraste (via AccessibilityContext)
 *   3. Fonte — botões + e - para aumentar/diminuir a escala de texto
 *
 * Cada botão tem aria-pressed ou aria-label descritivo.
 * Alvo de toque mínimo: 44px.
 *
 * "use client" necessário por hooks de estado/contexto.
 */

"use client";

import { useTheme } from "next-themes";
import { startTransition, useEffect, useRef, useState } from "react";
import { useAccessibility } from "@/hooks/useAccessibility";

export default function AccessibilityBar() {
  const { resolvedTheme, setTheme } = useTheme();
  const {
    highContrast,
    toggleContrast,
    fontSize,
    increaseFontSize,
    decreaseFontSize,
    fontScales,
  } = useAccessibility();

  /* Evitar mismatch de hidratação com next-themes */
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startTransition(() => setMounted(true));
  }, []);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (!panelRef.current?.contains(target) && !triggerRef.current?.contains(target)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  const isDark = mounted && resolvedTheme === "dark";
  const isMaxFont = fontSize === fontScales[fontScales.length - 1];
  const isMinFont = fontSize === fontScales[0];

  return (
    <>
      {open && (
        <div
          ref={panelRef}
          id="a11y-menu"
          role="dialog"
          aria-modal="false"
          aria-label="Menu de acessibilidade"
          className="fixed bottom-20 right-3 z-[70] w-[calc(100vw-1.5rem)] max-w-sm rounded-xl border border-border bg-surface p-3 shadow-2xl sm:right-5"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="font-heading text-base font-bold text-foreground">
              Acessibilidade
            </h2>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="Fechar menu de acessibilidade"
              className="a11y-bar-btn justify-center"
            >
              <span aria-hidden="true" className="text-xl leading-none">×</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-pressed={isDark}
              aria-label={isDark ? "Mudar para tema claro" : "Mudar para tema escuro"}
              className="a11y-bar-btn justify-center border-border"
              title={isDark ? "Tema claro" : "Tema escuro"}
            >
              <span aria-hidden="true" className="text-base leading-none">
                {mounted ? (isDark ? "☀️" : "🌙") : "🌙"}
              </span>
              <span className="text-xs">Tema</span>
            </button>

            <button
              type="button"
              onClick={toggleContrast}
              aria-pressed={highContrast}
              aria-label={
                highContrast ? "Desativar alto contraste" : "Ativar alto contraste"
              }
              className="a11y-bar-btn justify-center border-border"
              title="Alto contraste"
            >
              <span aria-hidden="true" className="text-base leading-none">◑</span>
              <span className="text-xs">Contraste</span>
            </button>

            <div
              className="col-span-2 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2"
              role="group"
              aria-label="Tamanho da fonte"
            >
              <button
                type="button"
                onClick={decreaseFontSize}
                disabled={isMinFont}
                aria-label="Diminuir tamanho da fonte"
                className="a11y-bar-btn justify-center border-border disabled:cursor-not-allowed disabled:opacity-40"
                title="Diminuir fonte"
              >
                <span aria-hidden="true" className="text-base font-bold leading-none">A−</span>
                <span className="text-xs">Fonte −</span>
              </button>

              <span
                className="min-w-12 text-center text-xs text-muted"
                aria-live="polite"
                aria-label={`Tamanho atual: ${fontSize}%`}
              >
                {fontSize}%
              </span>

              <button
                type="button"
                onClick={increaseFontSize}
                disabled={isMaxFont}
                aria-label="Aumentar tamanho da fonte"
                className="a11y-bar-btn justify-center border-border disabled:cursor-not-allowed disabled:opacity-40"
                title="Aumentar fonte"
              >
                <span aria-hidden="true" className="text-base font-bold leading-none">A+</span>
                <span className="text-xs">Fonte +</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls="a11y-menu"
        aria-label={open ? "Fechar menu de acessibilidade" : "Abrir menu de acessibilidade"}
        title="Acessibilidade"
        className="fixed bottom-5 right-3 z-[60] flex h-12 items-center gap-2 rounded-full border-2 border-accent bg-primary px-3 text-sm font-bold text-primary-foreground shadow-xl transition-all hover:-translate-y-0.5 hover:shadow-2xl sm:right-5 sm:px-4"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 shrink-0"
        >
          <circle cx="12" cy="4" r="2" fill="currentColor" stroke="none" />
          <path d="M10.5 8.5h3l2 4h3" />
          <path d="m13.5 12.5-2 4.5H8" />
          <circle cx="12" cy="12" r="9" />
        </svg>
        <span className="hidden sm:inline">Acessibilidade</span>
      </button>
    </>
  );
}
