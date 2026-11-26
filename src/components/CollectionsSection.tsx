import { COLECOES } from '../data/services';

export function CollectionsSection() {
  return (
    <section className="secao" id="colecoes">
      <div className="wrap">
        <div className="cabeca cabeca--centro">
          <p className="sobrelinha">Coleções e serviços</p>
          <h2 className="titulo-l">
            Escolha como levar <em>o verde</em>
          </h2>
          <p className="cabeca__texto">
            De exemplares raros para colecionadores a Mini Jardins na Taça, lembrancinhas
            personalizadas e substratos completos em Lagoa da Prata.
          </p>
        </div>

        <div className="pacotes">
          {COLECOES.map((col) => (
            <article
              key={col.title}
              className={`pacote revela${col.featured ? ' pacote--destaque' : ''}`}
            >
              <p className="pacote__tipo">{col.kind}</p>
              <h3>{col.title}</h3>
              <p className="pacote__preco">
                <small>{col.priceLead}</small>
                {col.priceValue}
              </p>
              <ul>
                {col.items.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
              <a
                className={`botao${col.featured ? '' : ' botao--linha'}`}
                href="#"
                data-whatsapp={col.whatsappMessage}
              >
                <span className="btn-rolling__wrap">
                  <span className="btn-rolling__text">Consultar no WhatsApp</span>
                  <span className="btn-rolling__text is-clone" aria-hidden="true">
                    Consultar no WhatsApp
                  </span>
                </span>
              </a>
            </article>
          ))}
        </div>

        <p className="nota-exemplo">
          Enviamos fotos reais da bancada do dia pelo WhatsApp para você escolher cada planta antes
          de fechar o pedido.
        </p>
      </div>
    </section>
  );
}

export default CollectionsSection;
