import { useEffect, useRef, useState } from 'react';
import { BEFORE_AFTER_ITEMS, type BeforeAfterItem } from '../data/salonData';
import { ResilientImage } from './ResilientImage';
import { SectionNextButton } from './SectionNextButton';

interface BeforeAfterSectionProps {
  onBookTransformation: (serviceValue: string) => void;
}

export function BeforeAfterSection({
  onBookTransformation,
}: BeforeAfterSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [activeModalItem, setActiveModalItem] = useState<BeforeAfterItem | null>(
    null
  );

  const goToSlide = (idx: number) => {
    const track = trackRef.current;
    const clamped = Math.max(0, Math.min(idx, BEFORE_AFTER_ITEMS.length - 1));
    const target = slideRefs.current[clamped];
    if (track && target) {
      track.scrollTo({
        left: target.offsetLeft - track.offsetLeft,
        behavior: 'smooth',
      });
    }
    setCurrentIdx(clamped);
  };

  const handlePrev = () => {
    goToSlide(currentIdx > 0 ? currentIdx - 1 : BEFORE_AFTER_ITEMS.length - 1);
  };

  const handleNext = () => {
    goToSlide(currentIdx < BEFORE_AFTER_ITEMS.length - 1 ? currentIdx + 1 : 0);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      const scrollLeft = track.scrollLeft;
      let bestIdx = 0;
      let bestDist = Infinity;
      slideRefs.current.forEach((slide, i) => {
        if (!slide) return;
        const dist = Math.abs(slide.offsetLeft - track.offsetLeft - scrollLeft);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });
      setCurrentIdx(bestIdx);
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!activeModalItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModalItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModalItem]);

  return (
    <section
      id="antes-depois"
      className="scroll-mt-20 bg-dark-surface-container-low border-y border-dark-outline-variant py-section"
    >
      <div className="max-w-5xl mx-auto px-page-margin">
        <div className="flex items-end justify-between gap-gutter-md mb-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-dark-primary uppercase">
              Prova Real
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
              Antes e depois no salão
            </h2>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Resultado anterior"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-high text-dark-primary border border-dark-outline-variant hover:border-dark-primary transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próximo resultado"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-high text-dark-primary border border-dark-outline-variant hover:border-dark-primary transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-gutter-md overflow-x-auto snap-x snap-mandatory scroll-smooth pb-gutter-sm no-scrollbar"
        >
          {BEFORE_AFTER_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className="shrink-0 w-full md:w-[calc(50%-8px)] snap-start rounded-lg bg-dark-surface-container border border-dark-outline-variant overflow-hidden flex flex-col justify-between"
            >
              <button
                type="button"
                onClick={() => setActiveModalItem(item)}
                className="group relative w-full h-60 overflow-hidden bg-dark-surface-container-high text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-dark-primary"
                aria-label={`Ver detalhes da transformação: ${item.title}`}
              >
                <ResilientImage
                  src={item.imageUrl}
                  alt={item.alt}
                  className="w-full h-60 object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  fallbackTitle={item.title}
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-dark-surface-container-lowest/85 text-dark-on-surface border border-dark-outline-variant font-label text-label-sm">
                  <span className="material-symbols-outlined text-label-lg text-dark-primary" aria-hidden="true">
                    zoom_in
                  </span>
                  <span>Detalhes</span>
                </span>
              </button>

              <div className="p-gutter-md flex flex-col gap-gutter-xs">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-headline text-headline-md text-dark-on-surface">
                    {item.title}
                  </h3>
                  <span className="font-label text-label-md text-dark-primary shrink-0">
                    {item.tag}
                  </span>
                </header>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel Indicators */}
        <div
          className="flex items-center justify-center gap-gutter-sm pt-gutter-md"
          aria-label="Indicadores do carrossel"
        >
          {BEFORE_AFTER_ITEMS.map((item, idx) => {
            const isActive = currentIdx === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Ir para resultado ${idx + 1}: ${item.title}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-2 rounded-full transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary ${
                  isActive
                    ? 'w-6 bg-dark-primary'
                    : 'w-2 bg-dark-outline-variant hover:bg-dark-outline'
                }`}
              />
            );
          })}
        </div>

        <SectionNextButton
          targetId="produtos"
          label="Próxima dobra: Linha Glow Hair"
        />
      </div>

      {/* Transformation Detail Modal */}
      {activeModalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-transform-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-page-margin"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-dark-surface-container border border-dark-outline-variant overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 bg-dark-surface-container-high">
              <ResilientImage
                src={activeModalItem.imageUrl}
                alt={activeModalItem.alt}
                className="w-full h-full object-cover"
                fallbackTitle={activeModalItem.title}
              />
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                aria-label="Fechar detalhes"
                className="absolute top-3 right-3 inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-lowest/90 text-dark-on-surface border border-dark-outline-variant hover:border-dark-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3
                  id="modal-transform-title"
                  className="font-headline text-headline-md text-dark-on-surface"
                >
                  {activeModalItem.title}
                </h3>
                <span className="font-label text-label-md text-dark-primary">
                  {activeModalItem.tag}
                </span>
              </div>

              <p className="font-body text-body-md text-dark-on-surface-variant">
                {activeModalItem.description}
              </p>

              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-dark-on-surface">
                {activeModalItem.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-dark-primary text-title-md mt-0.5"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => setActiveModalItem(null)}
                  className="px-4 py-2.5 rounded-full border border-dark-outline-variant text-dark-on-surface font-label text-label-md hover:border-dark-primary cursor-pointer"
                >
                  Fechar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const serviceValue = activeModalItem.bookingServiceValue;
                    setActiveModalItem(null);
                    onBookTransformation(serviceValue);
                  }}
                  className="inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-md hover:bg-dark-primary-container cursor-pointer"
                >
                  <span>Agendar este procedimento</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
