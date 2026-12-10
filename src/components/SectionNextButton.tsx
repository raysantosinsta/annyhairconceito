interface SectionNextButtonProps {
  targetId: string;
  label: string;
  direction?: 'down' | 'up';
  className?: string;
}

export function SectionNextButton({
  targetId,
  label,
  direction = 'down',
  className = '',
}: SectionNextButtonProps) {
  const handleNavigate = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = prefersReducedMotion ? 'auto' : 'smooth';

    if (targetId === 'topo') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const target = document.getElementById(targetId);
    if (!target) return;

    target.scrollIntoView({
      behavior,
      block: 'start',
    });
  };

  return (
    <div className={`flex justify-center pt-gutter-lg ${className}`}>
      <button
        type="button"
        onClick={handleNavigate}
        className="group inline-flex items-center gap-gutter-sm min-h-10 px-4 py-2 rounded-full bg-dark-surface-container/80 border border-dark-outline-variant text-dark-on-surface-variant hover:border-dark-primary hover:text-dark-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
      >
        <span className="font-label text-label-md">{label}</span>
        <span
          className={`material-symbols-outlined text-title-md text-dark-primary transition-transform duration-150 ${
            direction === 'up'
              ? 'group-hover:-translate-y-0.5'
              : 'group-hover:translate-y-0.5'
          }`}
          aria-hidden="true"
        >
          {direction === 'up' ? 'arrow_upward' : 'arrow_downward'}
        </span>
      </button>
    </div>
  );
}
