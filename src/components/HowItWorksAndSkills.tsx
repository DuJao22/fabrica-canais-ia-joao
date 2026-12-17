import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILLS_META } from '../data/courseData';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    number: '01',
    title: 'Instale, ative com DXNLXV e configure o Muse',
    description:
      'Você começa preparando seu ambiente, organizando projetos e gravando instruções fixas, Prompt Mestre e tom de voz no Muse para ele trabalhar como editor do seu canal.',
    detail: 'Módulos 1 ao 4 · Configuração do Muse e pesquisa de pautas',
  },
  {
    number: '02',
    title: 'Domine hooks, roteiros, edição e ritmo por plataforma',
    description:
      'Aprenda passo a passo dentro das próprias aulas a escrever ganchos de 3 segundos, produzir vídeos curtos, carrosséis e vídeos longos no Instagram, TikTok e YouTube.',
    detail: 'Módulos 5 ao 10 · Produção, voz, legendas e plataformas',
  },
  {
    number: '03',
    title: 'Escale em lote, analise métricas e monetize com ética',
    description:
      'Organize um calendário de 30 dias, faça testes A/B reais e aplique os módulos bônus de afiliados (Shopee, Mercado Livre e TikTok Shop) com transparência (#publi).',
    detail: 'Módulos 11 ao 14 · Escala, métricas, afiliados e plano de 30 dias',
  },
];

export function HowItWorksAndSkills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.reveal-step', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.steps-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.reveal-skill', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.skills-preview-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="como-funciona"
      ref={sectionRef}
      className="relative border-b border-emerald-500/15 bg-[#040906] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        <div>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-emerald-300">Como funciona o método</p>
            <h2
              className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-emerald-50"
              style={{ textWrap: 'balance' }}
            >
              Tudo mastigado em texto para aprender e aplicar direto no Muse
            </h2>
          </div>

          <div className="steps-grid mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {STEPS.map((step) => (
              <article
                key={step.number}
                className="reveal-step glass-surface flex flex-col justify-between rounded-2xl border border-emerald-500/20 p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-400/40"
              >
                <div>
                  <span className="font-mono text-sm font-semibold text-lime-300 tabular-nums">
                    {step.number}.
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-emerald-50 leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-emerald-100/75">
                    {step.description}
                  </p>
                </div>
                <p className="mt-6 border-t border-emerald-500/15 pt-4 text-xs text-emerald-300/75">
                  {step.detail}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-emerald-300">
                Competências desenvolvidas
              </p>
              <h2
                className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-emerald-50"
                style={{ textWrap: 'balance' }}
              >
                Oito habilidades práticas acompanhadas em tempo real
              </h2>
            </div>
            <p className="text-sm text-emerald-200/65 max-w-md">
              Resultados variam conforme execução, consistência e regras de cada rede.
              Acompanhe sua evolução nas 8 frentes abaixo na Área do aluno.
            </p>
          </div>

          <div className="skills-preview-grid mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS_META.map((skill, idx) => (
              <div
                key={skill.id}
                className="reveal-skill rounded-2xl border border-emerald-500/15 bg-[#07110b]/80 p-5 transition-colors hover:border-emerald-400/35"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-semibold text-emerald-50">
                    {skill.label}
                  </h3>
                  <span className="font-mono text-xs text-emerald-300/60 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-emerald-100/70">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
