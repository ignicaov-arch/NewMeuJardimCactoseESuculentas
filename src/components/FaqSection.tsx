import { FAQ_ITEMS } from '../data/socialProof';

export function FaqSection() {
  return (
    <section className="secao secao--papel" id="duvidas">
      <div className="wrap faq">
        <div className="cabeca">
          <p className="sobrelinha">Dúvidas frequentes</p>
          <h2 className="titulo-l">
            Cuidados e <em>encomendas</em>
          </h2>
        </div>

        <div className="faq__lista">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="pergunta">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
