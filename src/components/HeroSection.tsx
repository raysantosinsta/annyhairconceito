import { SALON_IMAGES, buildWhatsAppUrl } from '../data/salonData';
import { ResilientImage } from './ResilientImage';
import { SectionNextButton } from './SectionNextButton';

export function HeroSection() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="max-w-5xl mx-auto px-page-margin pt-gutter-lg pb-section">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-center">
          <div className="flex flex-col gap-gutter-md">
            <div>
              <span
                role="status"
                className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-dark-secondary-container text-dark-on-surface border border-dark-outline-variant"
              >
                <span
                  className="material-symbols-outlined text-label-lg text-dark-primary"
                  aria-hidden="true"
                >
                  auto_awesome
                </span>
                <span className="font-label text-label-md">
                  Especialista em Loiros e Alisamentos
                </span>
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
              Loiros iluminados e liso espelhado com saúde capilar
            </h1>

            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty max-w-prose">
              Atendimento exclusivo no bairro João XXIII com técnicas de alta precisão, linha
              própria Glow Hair e transparência em cada etapa.
            </p>

            <div className="flex flex-col sm:flex-row gap-gutter-sm pt-gutter-xs">
              <a
                href={buildWhatsAppUrl(
                  'Olá Anne! Quero agendar um horário no salão.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chat
                </span>
                <span>Agendar no WhatsApp</span>
              </a>

              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-transparent text-dark-primary border border-dark-primary font-label text-label-lg hover:bg-dark-surface-container-high transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
              >
                <span>Ver tabela de preços</span>
              </a>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container h-96 md:h-[460px]">
            <ResilientImage
              src={SALON_IMAGES.heroBlonde}
              alt="Resultado de loiro iluminado e ondas com brilho intenso feito por Anny Hair Conceito"
              className="w-full h-full object-cover object-top"
              fallbackTitle="Loiros Iluminados • Anny Hair Conceito"
            />
          </div>
        </div>
      </section>

      {/* 2. Faixa de Confiança */}
      <section
        aria-label="Indicadores de confiança do salão"
        className="bg-dark-surface-container-low border-y border-dark-outline-variant"
      >
        <div className="max-w-5xl mx-auto px-page-margin py-gutter-lg">
          <div className="grid grid-cols-3 gap-gutter-md text-center">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-dark-primary tabular-nums">
                4.580+
              </span>
              <span className="font-label text-label-md text-dark-on-surface-variant">
                Seguidoras reais
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs border-x border-dark-outline-variant px-gutter-xs">
              <span className="font-headline text-headline-md text-dark-primary tabular-nums">
                1.138+
              </span>
              <span className="font-label text-label-md text-dark-on-surface-variant">
                Resultados no feed
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-dark-primary">
                Glow Hair
              </span>
              <span className="font-label text-label-md text-dark-on-surface-variant">
                Linha própria
              </span>
            </div>
          </div>

          <SectionNextButton
            targetId="servicos"
            label="Próxima dobra: Serviços e Preços"
          />
        </div>
      </section>
    </>
  );
}
