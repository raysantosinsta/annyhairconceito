import { useEffect, useRef, useState } from 'react';
import {
  GLOW_HAIR_PRODUCTS,
  SALON_IMAGES,
  buildWhatsAppUrl,
} from '../data/salonData';
import { ResilientImage } from './ResilientImage';
import { SectionNextButton } from './SectionNextButton';

export function ProductsAndTrainingSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);

  const goToSlide = (idx: number) => {
    const track = trackRef.current;
    const clamped = Math.max(0, Math.min(idx, GLOW_HAIR_PRODUCTS.length - 1));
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
    goToSlide(currentIdx > 0 ? currentIdx - 1 : GLOW_HAIR_PRODUCTS.length - 1);
  };

  const handleNext = () => {
    goToSlide(currentIdx < GLOW_HAIR_PRODUCTS.length - 1 ? currentIdx + 1 : 0);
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

  return (
    <>
      {/* 5. Produtos Anne Cosméticos — Carrossel */}
      <section
        id="produtos"
        className="scroll-mt-20 max-w-5xl mx-auto px-page-margin py-section"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-dark-primary uppercase">
              Anne Cosméticos
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
              Leve o brilho do salão para casa com a linha Glow Hair
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              Fórmulas desenvolvidas para manter o liso alinhado, proteger contra o calor e
              prolongar a saúde dos fios entre uma visita e outra.
            </p>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Produto anterior"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-high text-dark-primary border border-dark-outline-variant hover:border-dark-primary transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próximo produto"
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
          {GLOW_HAIR_PRODUCTS.map((product, idx) => (
            <article
              key={product.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className="shrink-0 w-full sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] snap-start rounded-xl bg-dark-surface-container border border-dark-outline-variant overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-56 bg-dark-surface-container-high overflow-hidden">
                  <ResilientImage
                    src={product.imageUrl}
                    alt={product.alt}
                    className="w-full h-full object-cover"
                    fallbackTitle={product.name}
                  />
                </div>

                <div className="p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-dark-primary">
                    {product.line}
                  </span>
                  <h3 className="font-headline text-headline-md text-dark-on-surface">
                    {product.name}
                  </h3>
                  <p className="font-label text-label-md text-dark-secondary">
                    {product.benefit}
                  </p>
                  <p className="font-body text-body-md text-dark-on-surface-variant text-pretty pt-gutter-xs">
                    {product.description}
                  </p>
                </div>
              </div>

              <div className="px-gutter-md pb-gutter-md pt-gutter-sm border-t border-dark-outline-variant">
                <a
                  href={buildWhatsAppUrl(product.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-dark-secondary-container text-dark-on-surface border border-dark-outline-variant font-label text-label-md hover:bg-brand-wine transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    shopping_bag
                  </span>
                  <span>Quero este produto</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Product Carousel Indicators */}
        <div
          className="flex items-center justify-center gap-gutter-sm pt-gutter-md"
          aria-label="Indicadores do carrossel de produtos"
        >
          {GLOW_HAIR_PRODUCTS.map((product, idx) => {
            const isActive = currentIdx === idx;
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Ver produto ${idx + 1}: ${product.name}`}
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
          targetId="treinamentos"
          label="Próxima dobra: Treinamentos VIP"
        />
      </section>

      {/* 6. Treinamentos */}
      <section
        id="treinamentos"
        className="scroll-mt-20 bg-dark-surface-container-low border-y border-dark-outline-variant py-section"
      >
        <div className="max-w-5xl mx-auto px-page-margin">
          <div className="rounded-xl bg-dark-surface-container border border-dark-primary overflow-hidden grid grid-cols-1 md:grid-cols-2 items-stretch">
            <div className="h-60 md:h-auto min-h-[280px] bg-dark-surface-container-high">
              <ResilientImage
                src={SALON_IMAGES.trainingMasterclass}
                alt="Treinamento prático de cabeleireiras ministrado por Anne Aparecida"
                className="w-full h-full object-cover"
                fallbackTitle="Treinamentos VIP com a Anne"
              />
            </div>

            <div className="p-gutter-lg flex flex-col justify-center gap-gutter-md">
              <div>
                <span className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-dark-secondary-container text-dark-on-surface border border-dark-outline-variant font-label text-label-md">
                  Novidade • Formação Profissional
                </span>
              </div>

              <h2 className="font-headline text-headline-lg-mobile text-dark-on-surface text-balance">
                Treinamentos VIP com a Anne
              </h2>

              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                Para cabeleireiras e iniciantes que desejam dominar técnicas de{' '}
                <strong>mechas sem marcas</strong>, <strong>alisamento orgânico</strong> e
                finalização com brilho espelhado.
              </p>

              <div className="flex flex-wrap gap-gutter-sm font-label text-label-md text-dark-on-surface">
                <span className="px-3 py-1 rounded-full bg-dark-surface-container-high border border-dark-outline-variant">
                  Prática em modelo
                </span>
                <span className="px-3 py-1 rounded-full bg-dark-surface-container-high border border-dark-outline-variant">
                  Certificado incluso
                </span>
              </div>

              <div>
                <a
                  href={buildWhatsAppUrl(
                    'Olá Anne! Quero saber mais sobre os treinamentos.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
                >
                  <span>Quero saber mais do curso</span>
                </a>
              </div>
            </div>
          </div>

          <SectionNextButton
            targetId="sobre"
            label="Próxima dobra: Sobre e Depoimentos"
          />
        </div>
      </section>
    </>
  );
}
