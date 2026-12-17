import { useState } from 'react';
import { Check, Copy, Info } from 'lucide-react';
import {
  REFERRAL_BENEFIT_TEXT,
  REFERRAL_CODE,
  REFERRAL_DISCLAIMER_TEXT,
} from '../data/courseData';

interface ReferralCodeCardProps {
  onCopySuccess: (message: string) => void;
  compact?: boolean;
  onOpenActivationLesson?: () => void;
}

export function ReferralCodeCard({
  onCopySuccess,
  compact = false,
  onOpenActivationLesson,
}: ReferralCodeCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(REFERRAL_CODE);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = REFERRAL_CODE;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    onCopySuccess(`Código ${REFERRAL_CODE} copiado!`);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-[#0c1d14] via-[#07120c] to-[#050a07] p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-400/10 blur-3xl"
      />
      <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-emerald-300">
            Módulo 1 · Ativação da ferramenta indicada
          </p>
          <h3 className="font-display text-lg sm:text-xl font-semibold text-emerald-50">
            Código de indicação para o cadastro inicial
          </h3>
          <p className="text-sm leading-relaxed text-emerald-100/80">
            {REFERRAL_BENEFIT_TEXT}
          </p>
          <p className="flex items-start gap-1.5 text-xs leading-relaxed text-emerald-200/60">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/70" aria-hidden="true" />
            <span>{REFERRAL_DISCLAIMER_TEXT}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="flex items-center gap-3 rounded-xl border border-emerald-400/35 bg-[#030705]/90 px-4 py-2.5">
            <span className="text-xs text-emerald-300/70">Código</span>
            <code className="font-mono text-base sm:text-lg font-semibold tracking-widest text-lime-300 select-all">
              {REFERRAL_CODE}
            </code>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-[#031008] transition-all duration-150 hover:bg-lime-300 active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Código copiado</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copiar código</span>
              </>
            )}
          </button>

          {!compact && onOpenActivationLesson && (
            <button
              type="button"
              onClick={onOpenActivationLesson}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-950/40 px-4 py-2.5 text-sm font-medium text-emerald-100 transition-colors hover:border-emerald-400/50 hover:bg-emerald-900/40 whitespace-nowrap shrink-0"
            >
              Abrir aula de ativação
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
