import { LINKBIO_VITRINE } from '../../data/linkbioData';

export function LinkBioShowcase() {
  return (
    <section aria-labelledby="vitrine-titulo">
      <h2 id="vitrine-titulo" className="linkbio-sec-title">
        Destaques do viveiro
      </h2>
      <div className="linkbio-vitrine__grid">
        {LINKBIO_VITRINE.map((item) => (
          <a
            key={item.title}
            href={item.href}
            className="linkbio-vitrine__card revela text-current"
            style={{ color: '#0B3D28', textDecoration: 'none' }}
          >
            <img
              src={item.src}
              width="400"
              height="300"
              loading="lazy"
              decoding="async"
              alt={item.alt}
              className="linkbio-vitrine__img"
            />
            <span className="linkbio-vitrine__title">{item.title}</span>
            <span className="linkbio-vitrine__cap">{item.caption}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default LinkBioShowcase;
