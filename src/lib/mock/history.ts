/**
 * mock/history.js
 *
 * Dados de exemplo para a linha do tempo histórica da banda.
 * TODO: substituir pela busca ao Prismic com getHistory() em src/lib/data.js.
 */

import type { HistoryEntry } from "@/types/history";

export const mockHistory: HistoryEntry[] = [
  {
    id: "maestro-01-emilio",
    decade: "1º Maestro",
    title: "Seu Emílio",
    description:
      "Primeiro maestro à frente da corporação musical em Divisa Nova – MG, responsável pelos passos iniciais da formação dos músicos locais.",
    imageUrl: null,
    imageAlt: null,
  },
  {
    id: "maestro-02-miguel-brito",
    decade: "2º Maestro",
    title: "Miguel de Brito",
    description:
      "Deu continuidade ao trabalho musical iniciado na cidade, conduzindo os ensaios e as primeiras apresentações públicas da banda.",
    imageUrl: null,
    imageAlt: null,
  },
  {
    id: "maestro-03-vanderlei-brito",
    decade: "3º Maestro",
    title: "Vanderlei Brito",
    description:
      "Manteve viva a tradição das apresentações cívicas e religiosas de Divisa Nova durante sua regência.",
    imageUrl: null,
    imageAlt: null,
  },
  {
    id: "maestro-04-luiz-gonzaga",
    decade: "4º Maestro",
    title: "Luiz Gonzaga de Amaral",
    description:
      "Conduziu o grupo em uma fase importante de consolidação do repertório e integração com a comunidade divisanovense.",
    imageUrl: null,
    imageAlt: null,
  },
  {
    id: "maestro-05-sebastiao-brito",
    decade: "5º Maestro",
    title: "Sebastião Sérgio de Brito",
    description:
      "Esteve à frente da regência da banda dando prosseguimento à formação de instrumentistas na cidade.",
    imageUrl: null,
    imageAlt: null,
  },
  {
    id: "maestro-06-jose-angelo-vaz",
    decade: "6º Maestro (Patrono)",
    title: "José Ângelo Vaz",
    description:
      "Maestro cuja dedicação e legado musical deram nome à Banda Municipal de Divisa Nova, tornando-se referência histórica para a cultura local.",
    imageUrl: null,
    imageAlt: null,
  },
  {
    id: "maestro-07-julio-miranda",
    decade: "7º Maestro",
    title: "Júlio Miranda",
    description:
      "Deu sequência ao trabalho dos maestros anteriores, mantendo a banda ativa nos eventos culturais e festivos do município.",
    imageUrl: null,
    imageAlt: null,
  },
  {
    id: "maestro-08-thiago-estefani",
    decade: "Maestro Atual",
    title: "Thiago Estefani da Silva Bastos",

    description:
      "Atual regente da Banda Municipal José Ângelo Vaz, conduzindo os ensaios, o repertório e a formação de novos músicos em Divisa Nova.",
    imageUrl: null,
    imageAlt: null,
  },
];
