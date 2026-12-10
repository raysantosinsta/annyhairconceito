import {
  SERVICES,
  SERVICE_FILTERS,
  type ServiceCategory,
  buildWhatsAppUrl,
} from '../data/salonData';
import { SectionNextButton } from './SectionNextButton';

interface ServicesSectionProps {
  activeFilter: ServiceCategory;
  onFilterChange: (category: ServiceCategory) => void;
  selectedServiceValue: string;
  selectedLengthValue: string;
  onSelectTierForBooking: (serviceValue: string, lengthValue: string) => void;
}

export function ServicesSection({
  activeFilter,
  onFilterChange,
  selectedServiceValue,
  selectedLengthValue,
  onSelectTierForBooking,
}: ServicesSectionProps) {
  const visibleServices = SERVICES.filter(
    (service) => activeFilter === 'todos' || service.category === activeFilter
  );

  return (
    <section
      id="servicos"
      className="scroll-mt-20 max-w-5xl mx-auto px-page-margin py-section"
    >
      <div className="flex flex-col gap-gutter-sm mb-gutter-md">
        <span className="font-label text-label-md text-dark-primary uppercase">
          Serviços e Preços
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
          Tabela transparente por comprimento
        </h2>
        <p className="font-body text-body-md text-dark-on-surface-variant text-pretty max-w-prose">
          Valores claros para você escolher o procedimento ideal antes mesmo de chamar no WhatsApp.
          Toque em um comprimento para preencher seu pré-agendamento abaixo.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div
        className="flex flex-wrap gap-gutter-sm mb-gutter-lg"
        role="tablist"
        aria-label="Filtrar serviços"
      >
        {SERVICE_FILTERS.map((tab) => {
          const isSelected = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onFilterChange(tab.id)}
              className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary ${
                isSelected
                  ? 'bg-dark-primary text-dark-on-primary'
                  : 'bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:border-dark-primary'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
        {visibleServices.map((service) => {
          const isSingleCardInFilteredRow =
            service.fullWidth || visibleServices.length === 1;

          return (
            <article
              key={service.id}
              className={`${
                isSingleCardInFilteredRow ? 'md:col-span-2' : ''
              } h-full rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md ${
                service.featured
                  ? 'bg-dark-surface-container border border-dark-primary'
                  : 'bg-dark-surface-container-low border border-dark-outline-variant'
              }`}
            >
              <div className="flex flex-col gap-gutter-sm">
                <header className="flex items-start justify-between gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      className={`font-label text-label-md ${
                        service.kickerTone === 'secondary'
                          ? 'text-dark-secondary'
                          : 'text-dark-on-surface-variant'
                      }`}
                    >
                      {service.kicker}
                    </span>
                    <h3 className="font-headline text-headline-md text-dark-on-surface">
                      {service.title}
                    </h3>
                  </div>
                  <span className="font-label text-label-md text-dark-primary tabular-nums text-right shrink-0">
                    {service.priceSummaryLines[0]}
                    <br />
                    {service.priceSummaryLines[1]}
                  </span>
                </header>

                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  {service.description}
                </p>

                {service.tiers.length > 0 && (
                  <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs font-mono text-mono-md text-dark-on-surface tabular-nums">
                    {service.tiers.map((tier) => {
                      const isActiveTier =
                        selectedServiceValue === service.bookingServiceValue &&
                        selectedLengthValue === tier.bookingValue;

                      return (
                        <button
                          key={tier.label}
                          type="button"
                          onClick={() =>
                            onSelectTierForBooking(
                              service.bookingServiceValue,
                              tier.bookingValue
                            )
                          }
                          aria-pressed={isActiveTier}
                          title={`Selecionar ${service.title} (${tier.label}) para agendamento`}
                          className={`rounded px-gutter-sm py-gutter-xs flex justify-between items-center transition-colors duration-150 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary ${
                            isActiveTier
                              ? 'bg-dark-primary/20 border border-dark-primary text-dark-primary'
                              : 'bg-dark-surface-container-high border border-transparent hover:border-dark-outline-variant'
                          }`}
                        >
                          <span
                            className={
                              isActiveTier
                                ? 'text-dark-primary font-semibold'
                                : 'text-dark-on-surface-variant'
                            }
                          >
                            {tier.label}
                          </span>
                          <span>{tier.price}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <footer className="pt-gutter-sm border-t border-dark-outline-variant flex items-center justify-between gap-gutter-sm">
                <span
                  className={`font-label text-label-md ${
                    service.footerNoteTone === 'secondary'
                      ? 'text-dark-secondary'
                      : 'text-dark-on-surface-variant'
                  }`}
                >
                  {service.footerNote}
                </span>

                <a
                  href={buildWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-dark-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-primary rounded"
                >
                  <span>{service.ctaLabel}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </footer>
            </article>
          );
        })}
      </div>

      <SectionNextButton
        targetId="antes-depois"
        label="Próxima dobra: Antes e Depois"
      />
    </section>
  );
}
