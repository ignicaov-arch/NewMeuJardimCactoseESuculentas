import { ETAPAS_PROCESSO } from '../data/services';

export function ProcessTimeline() {
  return (
    <section className="secao secao--papel" id="processo">
      <div className="wrap processo">
        <div className="cabeca processo__cabeca">
          <p className="sobrelinha">Como funciona</p>
          <h2 className="titulo-l">
            Do primeiro contato <em>ao vaso pronto</em>
          </h2>
          <p className="cabeca__texto">
            Atendimento simples e transparente, seja na bancada da loja ou escolhendo por foto no
            WhatsApp.
          </p>
          <a className="botao" href="#encomenda">
            Fazer um pedido
          </a>
        </div>

        <ol className="linha-tempo">
          {ETAPAS_PROCESSO.map((item) => (
            <li key={item.step} className="revela">
              <span>{item.step}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default ProcessTimeline;
