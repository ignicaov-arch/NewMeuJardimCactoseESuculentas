import { BRAND } from '../data/brand';
import { sanitizeUrl } from '../domain/whatsapp';

export function InquirySection() {
  const safeMapsUrl = sanitizeUrl(BRAND.googleMapsUrl);

  return (
    <section className="data" id="encomenda">
      <figure className="data__foto" aria-hidden="true">
        <img
          src="/img/obra-5.webp"
          width="1600"
          height="900"
          loading="lazy"
          decoding="async"
          alt=""
        />
      </figure>

      <div className="wrap data__grade">
        <div className="data__texto">
          <p className="sobrelinha">Visite ou peça online</p>
          <h2 className="titulo-l">
            Escolha suas mudas <em>pelo WhatsApp</em>
          </h2>
          <p>
            Conte o que você procura e receba fotos reais das novidades da semana, arranjos na taça
            e suculentas raras com a Elizangela.
          </p>

          <address className="data__detalhes">
            <span>{BRAND.address.full}</span>
            <span>
              Seg a Sex 09:00 às 18:30 · Sábado 09:00 às 18:00 · WhatsApp {BRAND.phoneDisplay}
            </span>
            <span>{BRAND.address.accessibility}</span>
            <span>
              <a
                href={safeMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#A5D66B', textDecoration: 'underline' }}
              >
                Abrir rota no Google Maps
              </a>
            </span>
          </address>
        </div>

        <form
          className="consulta revela"
          id="consulta"
          noValidate
          aria-label="Solicitar atendimento pelo WhatsApp"
        >
          <label htmlFor="campo-nome">
            Seu nome
            <input
              id="campo-nome"
              className="campo-input text-base"
              type="text"
              name="nome"
              placeholder="Ex.: Laila Oliveira"
              autoComplete="name"
              required
            />
          </label>

          <label htmlFor="campo-interesse">
            O que você procura
            <select id="campo-interesse" className="campo-input text-base" name="interesse">
              <option value="Cactos e suculentas raras e importadas">
                Cactos e suculentas raras e importadas
              </option>
              <option value="Mini Jardim na Taça ou Vaso de Cerâmica">
                Mini Jardim na Taça ou Vaso de Cerâmica
              </option>
              <option value="Lembrancinhas personalizadas e brindes">
                Lembrancinhas personalizadas e brindes
              </option>
              <option value="Vasos, cuias, perlita, carvão e adubos">
                Vasos, cuias, perlita, carvão e adubos
              </option>
              <option value="Rosas do deserto, orquídeas e Urban Jungle">
                Rosas do deserto, orquídeas e Urban Jungle
              </option>
            </select>
          </label>

          <label htmlFor="campo-ambiente">
            Luz do ambiente
            <select id="campo-ambiente" className="campo-input text-base" name="ambiente">
              <option value="Sol pleno (quintal ou varanda aberta)">
                Sol pleno (quintal ou varanda aberta)
              </option>
              <option value="Meia-sombra (sol da manhã)">Meia-sombra (sol da manhã)</option>
              <option value="Interno bem iluminado (perto de janela)">
                Interno bem iluminado (perto de janela)
              </option>
            </select>
          </label>

          <label htmlFor="campo-detalhes">
            Observações (opcional)
            <input
              id="campo-detalhes"
              className="campo-input text-base"
              type="text"
              name="detalhes"
              placeholder="Espécie desejada, quantidade ou data"
              autoComplete="off"
            />
          </label>

          <p id="consulta-erro" className="consulta__erro" role="alert" aria-live="polite" />
          <p id="consulta-sucesso" className="consulta__sucesso" aria-live="polite" />

          <button className="botao botao--claro cursor-pointer" type="submit">
            Enviar pedido no WhatsApp
          </button>
          <p className="consulta__nota">
            Prepara sua mensagem para {BRAND.phoneDisplay}. Nada é enviado sem sua confirmação.
          </p>
        </form>
      </div>
    </section>
  );
}

export default InquirySection;
