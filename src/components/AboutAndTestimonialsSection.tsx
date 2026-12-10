import {
  ABOUT_PILLARS,
  SALON_IMAGES,
  TESTIMONIALS,
} from '../data/salonData';
import { ResilientImage } from './ResilientImage';
import { SectionNextButton } from './SectionNextButton';

export function AboutAndTestimonialsSection() {
  return (
    <section
      id="sobre"
      className="scroll-mt-20 max-w-5xl mx-auto px-page-margin py-section"
    >
      {/* 7. Sobre Nós e História do Salão */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center mb-section">
        <div className="md:col-span-5 rounded-xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container h-80 md:h-96">
          <ResilientImage
            src={SALON_IMAGES.annePortrait}
            alt="Anne Aparecida Rodrigues, fundadora do Anny Hair Conceito"
            className="w-full h-full object-cover object-top"
            fallbackTitle="Anne Aparecida Rodrigues"
          />
        </div>

        <div className="md:col-span-7 flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-dark-primary uppercase">
              Sobre Nós &amp; História do Salão
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
              O conceito criado por Anne Aparecida
            </h2>
          </div>

          <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
            O <strong>Anny Hair Conceito</strong> nasceu no coração do bairro João XXIII com um
            propósito claro: unir técnica de alto padrão em loiros e alisamentos com um atendimento
            acolhedor e preços transparentes.
          </p>
          <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
            Com mais de 1.100 transformações registradas, Anne expandiu o cuidado da cadeira para a
            criação da linha própria <strong>Anne Cosméticos (Glow Hair)</strong> e hoje também
            compartilha seu método em treinamentos práticos para novas profissionais.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-gutter-xs">
            {ABOUT_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs"
              >
                <span className="font-title text-title-md text-dark-primary">
                  {pillar.title}
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant">
                  {pillar.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 8. Depoimentos e avaliações de clientes */}
      <div
        id="depoimentos"
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-lg"
      >
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-dark-primary uppercase">
            Avaliações Reais
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
            Depoimentos e avaliações de clientes
          </h2>
        </div>

        <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg bg-dark-surface-container border border-dark-outline-variant shrink-0 self-start sm:self-auto">
          <span
            className="material-symbols-outlined text-dark-primary text-title-lg"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            star
          </span>
          <div className="flex items-baseline gap-gutter-xs">
            <span className="font-headline text-headline-md text-dark-on-surface tabular-nums">
              4,9
            </span>
            <span className="font-label text-label-md text-dark-on-surface-variant tabular-nums">
              (180+ avaliações)
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
        {TESTIMONIALS.map((item) => (
          <article
            key={item.id}
            className="h-full rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-sm">
              <div
                className="flex items-center gap-gutter-xs text-dark-primary"
                aria-label={`Avaliação ${item.rating} de 5 estrelas`}
              >
                {Array.from({ length: item.rating }).map((_, idx) => (
                  <span
                    key={idx}
                    className="material-symbols-outlined text-title-md"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="font-body text-body-md text-dark-on-surface text-pretty">
                {item.quote}
              </p>
            </div>

            <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-dark-outline-variant">
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-dark-secondary-container text-dark-primary font-label text-label-md shrink-0">
                  {item.initials}
                </span>
                <span className="font-title text-title-md text-dark-on-surface">
                  {item.name}
                </span>
              </div>
              <span className="font-label text-label-md text-dark-primary shrink-0">
                {item.service}
              </span>
            </footer>
          </article>
        ))}
      </div>

      <SectionNextButton
        targetId="agendar"
        label="Próxima dobra: Agendamento Online"
      />
    </section>
  );
}
