import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Lock, Play } from 'lucide-react';
import { COURSE_MODULES, TOTAL_LESSONS, TOTAL_MODULES } from '../data/courseData';
import { CourseModule } from '../types/course';

gsap.registerPlugin(ScrollTrigger);

interface LessonPathProps {
  completedSet: Set<string>;
  currentModuleId: number;
  overallPercentage: number;
  onSelectModule: (module: CourseModule) => void;
}

type NodeStatus = 'completed' | 'current' | 'upcoming';

export function LessonPath({
  completedSet,
  currentModuleId,
  overallPercentage,
  onSelectModule,
}: LessonPathProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.path-node-card', {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.path-container',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getModuleStatus = (mod: CourseModule): {
    status: NodeStatus;
    doneCount: number;
    totalCount: number;
  } => {
    const totalCount = mod.lessons.length;
    const doneCount = mod.lessons.filter((l) => completedSet.has(l.id)).length;
    if (doneCount === totalCount && totalCount > 0) {
      return { status: 'completed', doneCount, totalCount };
    }
    if (mod.id === currentModuleId || doneCount > 0) {
      return { status: 'current', doneCount, totalCount };
    }
    return { status: 'upcoming', doneCount, totalCount };
  };

  // Build sinuous SVG coordinates across 14 modules inside a clean viewBox (0 0 800 1400)
  const pathPoints = COURSE_MODULES.map((_, index) => {
    const y = 50 + index * 100;
    const x = index % 2 === 0 ? 220 : 580;
    return { x, y };
  });

  const sinuousD = pathPoints
    .map((pt, idx) => {
      if (idx === 0) return `M ${pt.x} ${pt.y}`;
      const prev = pathPoints[idx - 1];
      const midY = (prev.y + pt.y) / 2;
      return `C ${prev.x} ${midY}, ${pt.x} ${midY}, ${pt.x} ${pt.y}`;
    })
    .join(' ');

  return (
    <section
      id="trilha"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-emerald-500/15 bg-[#030705] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-[520px] w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.1)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-emerald-300">
              Trilha de aprendizagem
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-emerald-50"
              style={{ textWrap: 'balance' }}
            >
              Jornada completa em {TOTAL_MODULES} módulos e {TOTAL_LESSONS} aulas
            </h2>
            <p className="mt-2 text-sm sm:text-base text-emerald-100/70">
              Siga a sequência recomendada ou clique em qualquer módulo abaixo para estudar
              no seu ritmo. Nenhum conteúdo fica bloqueado.
            </p>
          </div>

          <div className="rounded-xl border border-emerald-500/20 bg-[#07110b] px-4 py-3 shrink-0">
            <div className="text-xs text-emerald-200/70">Progresso na trilha</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-2xl font-bold text-lime-300 tabular-nums">
                {overallPercentage}%
              </span>
              <span className="text-xs text-emerald-300/70 tabular-nums">concluído</span>
            </div>
          </div>
        </div>

        {/* Sinuous Path Canvas */}
        <div className="path-container relative mt-14">
          {/* Desktop Sinuous SVG Spine behind staggered cards */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 1400"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
          >
            <defs>
              <linearGradient id="trail-progress-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#a3e635" />
              </linearGradient>
            </defs>
            {/* Base track */}
            <path
              d={sinuousD}
              fill="none"
              stroke="rgba(52, 211, 153, 0.14)"
              strokeWidth="3"
              strokeDasharray="6 8"
            />
            {/* Illuminated progress curve */}
            <path
              ref={progressLineRef}
              d={sinuousD}
              fill="none"
              stroke="url(#trail-progress-grad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={Math.max(0, 100 - Math.max(overallPercentage, 4))}
              className="transition-all duration-500"
            />
          </svg>

          {/* Mobile Vertical Connector */}
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-6 top-8 w-px bg-gradient-to-b from-emerald-400/50 via-emerald-500/20 to-emerald-500/10 md:hidden"
          />

          <ol className="relative space-y-5 md:space-y-4">
            {COURSE_MODULES.map((mod, idx) => {
              const { status, doneCount, totalCount } = getModuleStatus(mod);
              const isLeft = idx % 2 === 0;

              return (
                <li
                  key={mod.id}
                  className={`path-node-card relative flex items-center md:min-h-[96px] ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Mobile Node Marker */}
                  <div className="relative z-10 mr-4 flex h-12 w-12 shrink-0 items-center justify-center md:hidden">
                    <NodeBadge status={status} moduleNumber={mod.id} />
                  </div>

                  {/* Staggered Module Node Card */}
                  <button
                    type="button"
                    onClick={() => onSelectModule(mod)}
                    className={`group relative w-full text-left md:w-[46%] rounded-2xl border p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                      status === 'completed'
                        ? 'border-emerald-400/40 bg-[#081910]/90 hover:border-emerald-300/65'
                        : status === 'current'
                          ? 'border-lime-400/45 bg-[#0b1d13]/95 shadow-[0_0_28px_rgba(52,211,153,0.14)] hover:border-lime-300/75'
                          : 'border-emerald-500/15 bg-[#060d09]/80 opacity-85 hover:opacity-100 hover:border-emerald-400/35'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="hidden md:flex shrink-0">
                          <NodeBadge status={status} moduleNumber={mod.id} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-emerald-300/75">
                            <span className="font-mono tabular-nums">
                              Módulo {String(mod.id).padStart(2, '0')}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{mod.platformFocus}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {doneCount}/{totalCount} aulas
                            </span>
                          </div>
                          <h3 className="mt-1 font-display text-base sm:text-lg font-semibold text-emerald-50 leading-snug group-hover:text-emerald-200 transition-colors">
                            {mod.title}
                          </h3>
                        </div>
                      </div>

                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-emerald-300/50 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-emerald-100/65 line-clamp-2">
                      {mod.summary}
                    </p>

                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span
                        className={
                          status === 'completed'
                            ? 'font-medium text-emerald-300'
                            : status === 'current'
                              ? 'font-medium text-lime-300'
                              : 'text-emerald-200/55'
                        }
                      >
                        {status === 'completed'
                          ? 'Módulo concluído'
                          : status === 'current'
                            ? 'Etapa atual recomendada'
                            : 'Disponível para acesso livre'}
                      </span>
                      <span className="text-emerald-300/70 group-hover:text-emerald-200">
                        Abrir módulo
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

function NodeBadge({
  status,
  moduleNumber,
}: {
  status: NodeStatus;
  moduleNumber: number;
}) {
  if (status === 'completed') {
    return (
      <span
        aria-label={`Módulo ${moduleNumber} concluído`}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/50 bg-emerald-400/20 text-emerald-300"
      >
        <Check className="h-4 w-4" aria-hidden="true" />
      </span>
    );
  }
  if (status === 'current') {
    return (
      <span
        aria-label={`Módulo ${moduleNumber} atual`}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-lime-300/70 bg-lime-400/20 text-lime-300 shadow-[0_0_16px_rgba(163,230,53,0.28)]"
      >
        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
      </span>
    );
  }
  return (
    <span
      aria-label={`Módulo ${moduleNumber} disponível`}
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-[#050c08] text-emerald-300/45"
    >
      <Lock className="h-4 w-4" aria-hidden="true" />
    </span>
  );
}
