import LogoEmblem from './LogoEmblem';

interface HeaderBarProps {
  isHome?: boolean;
}

export function HeaderBar({ isHome = true }: HeaderBarProps) {
  const prefix = isHome ? '' : '/';

  return (
    <div className="topo__barra">
      <nav className="menu" id="menu" aria-label="Navegação principal">
        <a href={`${prefix}#acervo`}>Acervo</a>
        <a href={`${prefix}#sobre`}>Sobre</a>
        <a href={`${prefix}#colecoes`}>Coleções</a>
        <a href={`${prefix}#cultivo`}>Cultivo</a>
        <a href="/linkbio">Links</a>
      </nav>

      <a
        className="marca text-current"
        href={isHome ? '#inicio' : '/'}
        aria-label="Meu Jardim Cactos e Suculentas, voltar ao início"
        style={{ color: 'inherit', textDecoration: 'none' }}
      >
        <LogoEmblem size={30} />
        <span>
          Meu <em>Jardim</em>
        </span>
      </a>

      <a className="topo__cta" href={`${prefix}#encomenda`}>
        Encomendar
      </a>

      <button
        type="button"
        className="topo__abrir cursor-pointer"
        id="abrir"
        aria-label="Abrir ou fechar menu"
        aria-expanded="false"
        aria-controls="menu"
      >
        <span />
        <span />
      </button>
    </div>
  );
}

export default HeaderBar;
