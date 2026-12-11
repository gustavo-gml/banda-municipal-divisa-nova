/**
 * ContactMap.js — Componente da página /contato
 *
 * Mapa de localização via iframe do Google Maps, específico para a página de contato.
 * (Similar ao LocationMap.js da Home, mas sem o título de seção — está na página de contato.)
 *
 * TODO: substituir src pelo embed real da sede da banda.
 */

const MAP_EMBED_URL =
  "https://www.google.com/maps/place/R.+Pastor+Luiz+J+Silva,+83+-+Divisa+Nova,+MG,+37142-000/@-21.507484,-46.1914903,19.3z/data=!4m15!1m8!3m7!1s0x94b5ffc793163bf7:0x60057ceb1e24c045!2sDivisa+Nova,+MG,+37134-000!3b1!8m2!3d-21.5120722!4d-46.1938902!16s%2Fg%2F1ywtx378s!3m5!1s0x94b5ffc84122f389:0x29a4f9bcfed4a513!8m2!3d-21.5071593!4d-46.1913952!16s%2Fg%2F11z4d548_1?entry=ttu&g_ep=EgoyMDI2MTAyMC4wIKXMDSoASAFQAw%3D%3D";

export default function ContactMap() {
  return (
    <div className="overflow-hidden rounded-xl border border-border shadow-sm">
      <iframe
        src={MAP_EMBED_URL}
        title="Mapa com a localização da Banda Municipal José Ângelo Vaz em Divisa Nova, MG"
        width="100%"
        height="360"
        style={{ border: 0, display: "block" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
