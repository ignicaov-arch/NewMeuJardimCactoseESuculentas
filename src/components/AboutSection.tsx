import { BRAND } from '../data/brand';
import { ABOUT_MEDIA } from '../data/catalog';

export function AboutSection() {
  return (
    <section className="secao secao--papel" id="sobre">
      <div className="wrap sobre">
        <figure className="sobre__foto revela">
          <img
            src={ABOUT_MEDIA.src800}
            srcSet={`${ABOUT_MEDIA.src800} 800w, ${ABOUT_MEDIA.src} 1200w`}
            sizes="(max-width: 900px) 92vw, 38vw"
            width={ABOUT_MEDIA.width}
            height={ABOUT_MEDIA.height}
            loading="lazy"
            decoding="async"
            alt={ABOUT_MEDIA.alt}
          />
          <figcaption>Curadoria da Elizangela · Santa Eugênia II</figcaption>
        </figure>

        <div className="sobre__texto">
          <p className="sobrelinha">Sobre a loja</p>
          <h2 className="titulo-l">
            Especialistas em <em>raras e importadas</em>
          </h2>
          <p className="sobre__lead answer-first">
            O Meu Jardim nasceu em Lagoa da Prata para atender colecionadores e apaixonados por
            cactos e suculentas raras e importadas, com curadoria pessoal da Elizangela na R. José
            de Castro Teixeira, 194.
          </p>
          <p>
            Além da maior diversidade de suculentas da região, cultivamos rosas do deserto, chifre
            de veado, orquídeas e folhagens Urban Jungle, e preparamos Mini Jardins na Taça, vasos
            de cerâmica e lembrancinhas personalizadas.
          </p>
          <p>
            Toda semana chegam novidades para a bancada e vendas online pelo WhatsApp{' '}
            {BRAND.phoneDisplay}.
          </p>
          <p className="assinatura">Elizangela · Meu Jardim</p>

          <ul className="sobre__numeros">
            <li>
              <strong className="conta" data-ate="510">
                0
              </strong>
              <span>registros no Instagram</span>
            </li>
            <li>
              <strong className="conta" data-ate="18">
                0
              </strong>
              <span>avaliações no Google (4,9★)</span>
            </li>
            <li>
              <strong className="conta" data-ate="6">
                0
              </strong>
              <span>dias abertos por semana</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
