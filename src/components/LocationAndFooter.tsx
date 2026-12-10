import { buildWhatsAppUrl } from '../data/salonData';
import { SectionNextButton } from './SectionNextButton';

export function LocationAndFooter() {
  return (
    <>
      {/* 10. Localização e Contato */}
      <section
        id="localizacao"
        className="scroll-mt-20 max-w-5xl mx-auto px-page-margin py-section"
      >
        <div className="rounded-xl bg-dark-surface-container border border-dark-outline-variant p-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-center">
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile text-dark-on-surface">
              Visite o salão
            </h2>
            <div className="flex flex-col gap-gutter-sm font-body text-body-md text-dark-on-surface-variant">
              <div className="flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-dark-primary text-title-lg shrink-0"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <span>
                  Rua Visconde de Cauipe, 338 — Lineu Machado / João XXIII, Fortaleza - CE
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-dark-primary text-title-lg shrink-0"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <span>Terça a Sábado, 09h às 19h</span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-dark-primary text-title-lg shrink-0"
                  aria-hidden="true"
                >
                  call
                </span>
                <a
                  href="tel:+5585997697005"
                  className="font-mono text-mono-md text-dark-on-surface tabular-nums hover:text-dark-primary transition-colors"
                >
                  (85) 99769-7005
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <a
              href="https://instagram.com/annyhairconceito"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant font-label text-label-lg hover:border-dark-primary transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span
                className="material-symbols-outlined text-title-md text-dark-primary"
                aria-hidden="true"
              >
                photo_camera
              </span>
              <span>Seguir @annyhairconceito</span>
            </a>
            <p className="font-label text-label-md text-dark-on-surface-variant text-center">
              Aceitamos cartões com acréscimo da maquineta.
            </p>
          </div>
        </div>

        <SectionNextButton
          targetId="topo"
          label="Voltar ao topo"
          direction="up"
        />
      </section>

      {/* Quiet Footer */}
      <footer className="max-w-5xl mx-auto px-page-margin pb-8 text-center">
        <p className="font-label text-label-sm text-dark-on-surface-variant">
          © {new Date().getFullYear()} Anny Hair Conceito · Fortaleza - CE
        </p>
      </footer>

      {/* 11. Barra Fixa WhatsApp */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-dark-surface-container-lowest/95 backdrop-blur-sm border-t border-dark-outline-variant px-page-margin py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-gutter-md">
          <div className="hidden sm:flex flex-col">
            <span className="font-title text-title-md text-dark-on-surface">
              Pronta para transformar seu cabelo?
            </span>
            <span className="font-label text-label-md text-dark-on-surface-variant">
              Atendimento direto com a Anne no WhatsApp
            </span>
          </div>
          <a
            href={buildWhatsAppUrl('Olá Anne! Quero agendar meu horário.')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-whatsapp-green text-on-whatsapp font-label text-label-lg hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              chat
            </span>
            <span>Agendar no WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
