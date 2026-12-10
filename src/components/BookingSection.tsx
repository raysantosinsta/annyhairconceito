import { useState, type FormEvent } from 'react';
import {
  BOOKING_LENGTH_OPTIONS,
  BOOKING_SERVICE_OPTIONS,
  BOOKING_SHIFT_OPTIONS,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/salonData';
import { SectionNextButton } from './SectionNextButton';

interface BookingSectionProps {
  selectedService: string;
  selectedLength: string;
  onServiceChange: (val: string) => void;
  onLengthChange: (val: string) => void;
}

export function BookingSection({
  selectedService,
  selectedLength,
  onServiceChange,
  onLengthChange,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [shift, setShift] = useState(BOOKING_SHIFT_OPTIONS[0].value);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const matchedService = SERVICES.find(
    (s) => s.bookingServiceValue === selectedService
  );
  const matchedTier = matchedService?.tiers.find(
    (t) => t.bookingValue === selectedLength
  );
  const estimatedPrice =
    matchedTier?.price ??
    (selectedService === 'Botox Redução Capilar' ? 'R$ 100,00 (Preço Único)' : null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setErrorMessage('Por favor, informe seu nome para gerar o agendamento.');
      setSubmittedMessage(null);
      return;
    }

    setErrorMessage('');
    const priceNote = estimatedPrice ? ` | Valor estimado: ${estimatedPrice}` : '';
    const msg = `Olá Anne! Me chamo ${trimmedName}. Gostaria de agendar: ${selectedService} | Cabelo: ${selectedLength} | Preferência: ${shift}${priceNote}.`;
    setSubmittedMessage(msg);
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="agendar"
      className="scroll-mt-20 bg-dark-surface-container-low border-y border-dark-outline-variant py-section"
    >
      <div className="max-w-5xl mx-auto px-page-margin">
        <div className="flex flex-col gap-gutter-sm mb-gutter-lg">
          <span className="font-label text-label-md text-dark-primary uppercase">
            Agendamento Online
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
            Reserve seu horário em 3 passos
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md mb-gutter-lg">
          <div className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-md flex items-start gap-gutter-md">
            <span className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full bg-dark-primary/15 text-dark-primary border border-dark-primary/40 font-label text-label-lg tabular-nums">
              1
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-dark-on-surface">
                Escolha o procedimento
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Selecione o serviço e o tamanho do cabelo abaixo.
              </p>
            </div>
          </div>

          <div className="rounded-lg bg-dark-surface-container border border-dark-primary p-gutter-md flex items-start gap-gutter-md">
            <span className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full bg-dark-primary/15 text-dark-primary border border-dark-primary/40 font-label text-label-lg tabular-nums">
              2
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-dark-on-surface">
                Confirme sua vaga
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Para <strong>Mechas</strong>, a reserva é confirmada mediante{' '}
                <strong>entrada de 50%</strong> do valor.
              </p>
            </div>
          </div>

          <div className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-md flex items-start gap-gutter-md">
            <span className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full bg-dark-primary/15 text-dark-primary border border-dark-primary/40 font-label text-label-lg tabular-nums">
              3
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-dark-on-surface">
                Viva a experiência
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Horário reservado especialmente para você no Anny Hair Conceito.
              </p>
            </div>
          </div>
        </div>

        {/* Formulário de Pré-agendamento Online */}
        <form
          id="booking-form"
          onSubmit={handleSubmit}
          noValidate
          className="rounded-xl bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-md text-dark-on-surface">
                Solicitar horário agora
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Preencha os dados para enviar seu pedido pronto direto para o WhatsApp da Anne.
              </p>
            </div>

            {estimatedPrice && (
              <div className="rounded-lg bg-dark-surface-container-high border border-dark-outline-variant px-gutter-md py-gutter-sm shrink-0">
                <span className="block font-label text-label-sm text-dark-on-surface-variant">
                  Estimativa selecionada
                </span>
                <span className="font-mono text-title-md text-dark-primary tabular-nums">
                  {estimatedPrice}
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-dark-on-surface">Seu nome</span>
              <input
                type="text"
                id="booking-name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                required
                placeholder="Ex.: Mariana Silva"
                className="w-full rounded-md bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-on-surface-variant px-gutter-md py-3 font-body text-body-md focus:border-dark-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-dark-on-surface">
                Serviço desejado
              </span>
              <select
                id="booking-service"
                value={selectedService}
                onChange={(e) => {
                  onServiceChange(e.target.value);
                  setSubmittedMessage(null);
                }}
                className="w-full rounded-md bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface px-gutter-md py-3 font-body text-body-md focus:border-dark-primary focus:outline-none"
              >
                {BOOKING_SERVICE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-dark-on-surface">
                Comprimento do cabelo
              </span>
              <select
                id="booking-length"
                value={selectedLength}
                onChange={(e) => {
                  onLengthChange(e.target.value);
                  setSubmittedMessage(null);
                }}
                className="w-full rounded-md bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface px-gutter-md py-3 font-body text-body-md focus:border-dark-primary focus:outline-none"
              >
                {BOOKING_LENGTH_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-dark-on-surface">
                Turno de preferência
              </span>
              <select
                id="booking-shift"
                value={shift}
                onChange={(e) => {
                  setShift(e.target.value);
                  setSubmittedMessage(null);
                }}
                className="w-full rounded-md bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface px-gutter-md py-3 font-body text-body-md focus:border-dark-primary focus:outline-none"
              >
                {BOOKING_SHIFT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="rounded-md bg-dark-error/15 border border-dark-error/50 text-dark-error px-gutter-md py-2 font-body text-body-md"
            >
              {errorMessage}
            </p>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-xs">
            <span className="font-label text-label-md text-dark-secondary">
              Resposta rápida no horário comercial (Terça a Sábado).
            </span>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                send
              </span>
              <span>Confirmar no WhatsApp</span>
            </button>
          </div>

          {submittedMessage && (
            <div
              role="status"
              className="rounded-lg bg-dark-surface-container-high border border-dark-primary p-gutter-md flex flex-col gap-gutter-sm"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-title text-title-md text-dark-primary">
                  Pedido pronto para envio
                </span>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface font-label text-label-sm hover:border-dark-primary cursor-pointer"
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  <span>{copied ? 'Copiado' : 'Copiar texto'}</span>
                </button>
              </div>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                {submittedMessage}
              </p>
              <div className="pt-gutter-xs">
                <a
                  href={buildWhatsAppUrl(submittedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-whatsapp-green text-on-whatsapp font-label text-label-lg hover:opacity-90 transition-opacity duration-150 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    chat
                  </span>
                  <span>Abrir conversa no WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </form>

        <SectionNextButton
          targetId="localizacao"
          label="Próxima dobra: Localização e Contato"
        />
      </div>
    </section>
  );
}
