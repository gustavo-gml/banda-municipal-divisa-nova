/**
 * mock/highlights.js
 *
 * Dados de exemplo para os slides de destaque do carrossel da Home.
 * TODO: substituir pela busca ao Prismic com getHighlights() em src/lib/data.js.
 */

import type { Highlight } from "@/types/highlight";

export const mockHighlights: Highlight[] = [
  {
    id: "hl-001",
    title: "Tradição que inspira",
    subtitle: "Mais de uma década levando música e cultura a Divisa Nova",
    imageUrl: "/images/banda1.jpeg",
    imageAlt:
      "Integrantes da Banda Municipal José Ângelo Vaz",
  },
  {
    id: "hl-002",
    title: "Apresentações memoráveis",
    subtitle: "A banda presente nos momentos especiais da cidade",
    imageUrl: "/images/banda2.jpeg",
    imageAlt:
      "Apresentação da Banda Municipal José Ângelo Vaz",
  },
  {
    id: "hl-003",
    title: "Cultura em cada apresentação",
    subtitle: "Uma história que se conta através da música",
    imageUrl: "/images/banda3.jpg",
    imageAlt:
      "Banda Municipal José Ângelo Vaz em apresentação",
  },
  {
    id: "hl-004",
    title: "Orgulho de Divisa Nova",
    subtitle: "Música, tradição e união em forma de arte",
    imageUrl: "/images/banda4.jpg",
    imageAlt:
      "Registro da Banda Municipal José Ângelo Vaz",
  },
  {
    id: "hl-005",
    title: "Nossa identidade",
    subtitle: "Preservando a cultura e formando novos músicos",
    imageUrl: "/images/banda5.jpg",
    imageAlt:
      "Integrantes da Banda Municipal José Ângelo Vaz",
  },
];
