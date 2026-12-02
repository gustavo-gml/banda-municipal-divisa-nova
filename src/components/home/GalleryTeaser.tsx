/**
 * GalleryTeaser.js
 *
 * Seção 5 da Home: prévia da galeria (4 miniaturas).
 *
 * TODO: substituir as divs placeholder por <Image> com as fotos reais da galeria.
 * TODO: adicionar lightbox ao clicar na miniatura (usar Modal.js ou biblioteca).
 *
 * Props:
 *   - items: array de itens da galeria ({ id, thumbnailSrc, alt, caption })
 */

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import GalleryVideo from "@/components/galeria/GalleryVideo";
import Image from "next/image";
import type { GalleryItem } from "@/types/gallery";

type GalleryTeaserProps = {
  items: GalleryItem[];
};

export default function GalleryTeaser({ items = [] }: GalleryTeaserProps) {
  const preview = items.slice(0, 4);

  return (
    <section id="galeria" aria-label="Galeria de Fotos" className="home-section bg-surface py-12">
      <Container>
        <SectionTitle subtitle="Momentos que ficam na memória">
          Galeria
        </SectionTitle>

        {preview.length === 0 ? (
          <p className="text-muted">Galeria em breve.</p>
        ) : (
          <ul
            className="grid grid-cols-2 gap-3 md:grid-cols-4"
            role="list"
            aria-label="Prévia da galeria de fotos"
          >
            {preview.map((item) => (
              <li key={item.id}>
                {item.type === "photo" ? (
                  <div
                    className={[
                      "relative aspect-square overflow-hidden rounded-lg",
                      "border border-border bg-background",
                    ].join(" ")}
                  >
                    <Image
                      src={item.thumbnailSrc}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 768px) 25vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <GalleryVideo item={item} />
                )}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8">
          <Button href="/galeria" variant="secondary">
            Acessar Galeria Completa
          </Button>
        </div>
      </Container>
    </section>
  );
}
