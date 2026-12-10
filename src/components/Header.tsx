import { buildWhatsAppUrl } from '../data/salonData';

const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#antes-depois', label: 'Resultados' },
  { href: '#produtos', label: 'Glow Hair' },
  { href: '#treinamentos', label: 'Cursos' },
  { href: '#sobre', label: 'Sobre' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-dark-surface-container-lowest/95 backdrop-blur-sm border-b border-dark-outline-variant">
      <div className="max-w-5xl mx-auto px-page-margin py-3 flex items-center justify-between gap-6">
        <a
          href="#topo"
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-primary rounded-lg"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-dark-secondary-container text-dark-primary border border-dark-outline-variant font-headline text-title-lg shrink-0">
            AH
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-dark-primary leading-none whitespace-nowrap">
              Anny Hair
            </span>
            <span className="font-label text-label-md text-dark-on-surface-variant whitespace-nowrap">
              Conceito
            </span>
          </div>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 text-body-md font-label text-dark-on-surface-variant"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-dark-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-primary rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={buildWhatsAppUrl(
            'Olá Anne! Vim pelo site e gostaria de agendar um horário.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-md hover:bg-dark-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            calendar_month
          </span>
          <span>Agendar</span>
        </a>
      </div>
    </header>
  );
}
