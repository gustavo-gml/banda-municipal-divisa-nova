/**
 * GalleryGrid.js — Componente da página /galeria
 *
 * Grade de fotos e vídeos com paginação "X de N".
 *
 * TODO: implementar lightbox ao clicar em um item (abrir em Modal.js ou biblioteca).
 * TODO: substituir divs placeholder por <Image> do next/image com as fotos reais.
 * TODO: adicionar filtro por ano ou tipo (foto/vídeo).
 * TODO: implementar paginação real conectada ao estado da URL (searchParams).
 *
 * Props:
 *   - items: array de itens ({ id, type, thumbnailSrc, alt, caption, year })
 *   - total: número total de itens (para paginação)
 *   - page: página atual (1-indexed)
 *   - pageSize: itens por página
 *   - onPageChange: callback (page: number) => void
 */

"use client";

import Image from "next/image";
import GalleryVideo from "@/components/galeria/GalleryVideo";
import type { GalleryItem } from "@/types/gallery";

type GalleryGridProps = {
  items: GalleryItem[];
  total: number;
  page: number;
  pageSize: number;
  onPageChange?: (page: number) => void;
};

export default function GalleryGrid({
  items = [],
  total = 0,
  page = 1,
  pageSize = 12,
  onPageChange,
}: GalleryGridProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  // ESTADO VAZIO (novo): quando nenhum item está cadastrado no Prismic, mostra mensagem
  // em vez de uma grade vazia. role="status" avisa leitores de tela.
  if (items.length === 0) {
    return (
      <p role="status" className="rounded-xl border border-border bg-surface p-8 text-center text-muted">
        Nenhuma foto ou vídeo cadastrado ainda. Volte em breve!
      </p>
    );
  }

  return (
    <div>
      {/* ---- Grade de itens ---- */}
      <ul
        className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4"
        role="list"
        aria-label={`Galeria — página ${page} de ${totalPages}`}
      >
        {items.map((item) => (
          <li key={item.id}>
            {item.type === "photo" ? (
              <div
                className={[
                  "group relative aspect-square overflow-hidden rounded-xl",
                  "cursor-pointer border border-border bg-surface",
                  "hover:border-accent transition-colors duration-150",
                ].join(" ")}
                aria-label={`Ver foto: ${item.caption}`}
              >
                <Image
                  src={item.thumbnailSrc}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="object-cover"
                />

                {/* Overlay ao hover */}
                <div
                  className="absolute inset-0 flex items-end bg-foreground/0 p-3 transition-colors duration-150 group-hover:bg-foreground/30"
                  aria-hidden="true"
                >
                  <span className="line-clamp-1 text-xs font-medium text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100">
                    {item.caption}
                  </span>
                </div>
              </div>
            ) : (
              <GalleryVideo item={item} />
            )}
          </li>
        ))}
      </ul>

      {/* ---- Paginação ---- */}
      {totalPages > 1 && (
        <nav
          className="mt-8 flex items-center justify-center gap-3"
          aria-label="Paginação da galeria"
        >
          <button
            type="button"
            onClick={() => onPageChange?.(page - 1)}
            disabled={page <= 1}
            aria-label="Página anterior"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface hover:bg-background disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
          >
            <span aria-hidden="true">‹</span>
          </button>

          <span
            className="text-sm font-medium text-foreground"
            aria-live="polite"
            aria-label={`Página ${page} de ${totalPages}`}
          >
            {page} de {totalPages}
          </span>

          <button
            type="button"
            onClick={() => onPageChange?.(page + 1)}
            disabled={page >= totalPages}
            aria-label="Próxima página"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface hover:bg-background disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
          >
            <span aria-hidden="true">›</span>
          </button>
        </nav>
      )}
    </div>
  );
}
