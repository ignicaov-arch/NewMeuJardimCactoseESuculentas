import { PRINCIPIOS_CULTIVO, TABELA_AMBIENTES } from '../data/services';

export function CultivationSection() {
  return (
    <section className="secao secao--noite" id="cultivo">
      <div className="wrap">
        <div className="cabeca">
          <p className="sobrelinha">Guia de cuidado</p>
          <h2 className="titulo-l">
            Mais <em>sol e raiz seca</em>, menos excesso
          </h2>
        </div>

        <ol className="principios">
          {PRINCIPIOS_CULTIVO.map((item) => (
            <li key={item.num} className="revela">
              <span className="principios__num">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>

        <blockquote className="citacao revela">
          <p>“Planta saudável começa no substrato que respira e na luz certa para cada folha.”</p>
        </blockquote>

        <div className="tabela-cultivo-wrap revela">
          <table className="tabela-cultivo" aria-label="Comparativo de cultivo por luminosidade">
            <thead>
              <tr>
                <th scope="col">Luminosidade</th>
                <th scope="col">Onde colocar</th>
                <th scope="col">Ritmo de rega</th>
                <th scope="col">Espécies indicadas</th>
              </tr>
            </thead>
            <tbody>
              {TABELA_AMBIENTES.map((row) => (
                <tr key={row.ambiente}>
                  <td>{row.ambiente}</td>
                  <td>{row.luz}</td>
                  <td>{row.rega}</td>
                  <td>{row.indicadas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default CultivationSection;
