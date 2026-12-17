import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckSquare,
  Clock,
  Copy,
  Lightbulb,
  Square,
  Terminal,
} from 'lucide-react';
import {
  ALL_LESSONS,
  COURSE_MODULES,
  SKILLS_META,
  TOTAL_LESSONS,
} from '../data/courseData';
import { Lesson } from '../types/course';
import { ReferralCodeCard } from './ReferralCodeCard';

interface LessonViewProps {
  lesson: Lesson;
  isCompleted: boolean;
  isFavorite: boolean;
  checklistState: boolean[];
  completedSet: Set<string>;
  onBackToDashboard: () => void;
  onSelectLesson: (lesson: Lesson) => void;
  onToggleComplete: (lessonId: string) => void;
  onToggleFavorite: (lessonId: string) => void;
  onToggleChecklistItem: (lessonId: string, itemIndex: number, totalItems: number) => void;
  onCopySuccess: (message: string) => void;
}

export function LessonView({
  lesson,
  isCompleted,
  isFavorite,
  checklistState,
  completedSet,
  onBackToDashboard,
  onSelectLesson,
  onToggleComplete,
  onToggleFavorite,
  onToggleChecklistItem,
  onCopySuccess,
}: LessonViewProps) {
  const [promptCopied, setPromptCopied] = useState(false);

  const module = COURSE_MODULES.find((m) => m.id === lesson.moduleId);
  const currentIndex = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? ALL_LESSONS[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < ALL_LESSONS.length - 1
      ? ALL_LESSONS[currentIndex + 1]
      : null;

  const checkedCount = checklistState.filter(Boolean).length;
  const totalChecklist = lesson.checklist.length;
  const checklistPct =
    totalChecklist > 0 ? Math.round((checkedCount / totalChecklist) * 100) : 0;

  const skillNames = lesson.skills
    .map((id) => SKILLS_META.find((s) => s.id === id)?.label)
    .filter(Boolean)
    .join(' · ');

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(lesson.musePrompt);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = lesson.musePrompt;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setPromptCopied(true);
    onCopySuccess('Prompt do Muse copiado!');
    window.setTimeout(() => setPromptCopied(false), 2200);
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#030705] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-emerald-500/15 pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-emerald-200/70">
            <button
              type="button"
              onClick={onBackToDashboard}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-emerald-500/20 bg-[#060f0a] px-3.5 py-2 text-xs sm:text-sm font-medium text-emerald-100 transition-colors hover:border-emerald-400/45 hover:text-emerald-200"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Área do aluno</span>
            </button>
            <span aria-hidden="true" className="text-emerald-500/40">
              /
            </span>
            <span className="tabular-nums">Módulo {lesson.moduleId}</span>
            <span aria-hidden="true" className="text-emerald-500/40">
              /
            </span>
            <span className="font-medium text-emerald-100 tabular-nums">
              Aula {lesson.globalNumber} de {TOTAL_LESSONS}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleFavorite(lesson.id)}
              aria-pressed={isFavorite}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isFavorite
                  ? 'border-lime-400/55 bg-lime-400/15 text-lime-200'
                  : 'border-emerald-500/25 bg-[#060f0a] text-emerald-100/80 hover:border-emerald-400/45'
              }`}
            >
              <Bookmark
                className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>{isFavorite ? 'Favoritada' : 'Favoritar'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleComplete(lesson.id)}
              aria-pressed={isCompleted}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'border border-emerald-400/50 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30'
                  : 'bg-emerald-400 text-[#031008] hover:bg-lime-300'
              }`}
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>{isCompleted ? 'Concluída' : 'Marcar como concluída'}</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Study Layout */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8 space-y-7">
            {/* Lesson Header */}
            <header className="space-y-3">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-emerald-300/80">
                <span>
                  Módulo {lesson.moduleId} · {module?.title}
                </span>
              </div>

              <h1
                className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-emerald-50 leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {lesson.title}
              </h1>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-emerald-200/70">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  Leitura e prática: {lesson.durationMinutes} min
                </span>
                <span aria-hidden="true">·</span>
                <span>Plataforma: {lesson.platform}</span>
                {skillNames && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Competências: {skillNames}</span>
                  </>
                )}
              </div>
            </header>

            {/* Special Referral Highlight Box for Module 1 Lesson 3 */}
            {lesson.hasReferralBox && (
              <ReferralCodeCard onCopySuccess={onCopySuccess} compact />
            )}

            {/* Intro Context Card (Objective & Overview) */}
            <section className="glass-surface rounded-2xl border border-emerald-500/20 p-6 space-y-4">
              <div>
                <h2 className="font-display text-base sm:text-lg font-semibold text-emerald-300">
                  Objetivo da aula
                </h2>
                <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-emerald-50/90">
                  {lesson.objective}
                </p>
              </div>
              <p className="border-t border-emerald-500/15 pt-4 text-sm sm:text-base leading-relaxed text-emerald-100/75">
                {lesson.description}
              </p>
            </section>

            {/* 1) O que você vai aprender */}
            <section
              aria-labelledby="learn-heading"
              className="rounded-2xl border border-emerald-500/20 bg-[#060f0a] p-6"
            >
              <h2
                id="learn-heading"
                className="font-display text-lg sm:text-xl font-semibold text-emerald-50"
              >
                1. O que você vai aprender
              </h2>
              <ul className="mt-4 space-y-2.5">
                {lesson.whatYouWillLearn.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-emerald-100/85"
                  >
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-400/15 text-emerald-300">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 2) Passo a passo mastigado */}
            <section
              aria-labelledby="steps-heading"
              className="rounded-2xl border border-emerald-500/20 bg-[#060f0a] p-6"
            >
              <h2
                id="steps-heading"
                className="font-display text-lg sm:text-xl font-semibold text-emerald-50"
              >
                2. Passo a passo mastigado
              </h2>
              <ol className="mt-5 space-y-4">
                {lesson.stepByStep.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-4 rounded-xl border border-emerald-500/15 bg-[#030705]/85 p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-400/15 font-mono text-xs font-bold text-lime-300 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-sm sm:text-base font-semibold text-emerald-50">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-emerald-100/75">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* 3) Prompt pronto para o Muse */}
            <section
              aria-labelledby="prompt-heading"
              className="rounded-2xl border border-emerald-400/30 bg-gradient-to-br from-[#08170f] via-[#050d08] to-[#030705] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400/15 text-lime-300">
                    <Terminal className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2
                      id="prompt-heading"
                      className="font-display text-lg sm:text-xl font-semibold text-emerald-50"
                    >
                      3. Prompt pronto para o Muse
                    </h2>
                    <p className="text-xs text-emerald-200/65">
                      Copie, substitua os itens entre colchetes e cole no seu projeto do Muse.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-2 text-xs sm:text-sm font-semibold text-[#031008] transition-all duration-150 hover:bg-lime-300 active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  {promptCopied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Prompt copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copiar prompt</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="mt-4 max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-emerald-500/20 bg-[#020503] p-4 font-mono text-xs sm:text-sm leading-relaxed text-emerald-100/90 select-all">
                <code>{lesson.musePrompt}</code>
              </pre>
            </section>

            {/* 4) Exemplo prático */}
            <section
              aria-labelledby="example-heading"
              className="rounded-2xl border border-emerald-500/20 bg-[#060f0a] p-6"
            >
              <div className="flex items-center gap-2.5">
                <Lightbulb className="h-5 w-5 text-lime-300 shrink-0" aria-hidden="true" />
                <h2
                  id="example-heading"
                  className="font-display text-lg sm:text-xl font-semibold text-emerald-50"
                >
                  4. Exemplo prático
                </h2>
              </div>

              <div className="mt-4 space-y-3 rounded-xl border border-emerald-500/15 bg-[#030705]/85 p-4">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-emerald-300">
                  <span className="font-semibold">
                    Canal fictício: {lesson.practicalExample.channelName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-200/75">
                    {lesson.practicalExample.scenario}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-emerald-100/85">
                  {lesson.practicalExample.outputSnippet}
                </p>
              </div>
            </section>

            {/* 5) Erros comuns e como evitar */}
            <section
              aria-labelledby="mistakes-heading"
              className="rounded-2xl border border-emerald-500/20 bg-[#060f0a] p-6"
            >
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="h-5 w-5 text-amber-300 shrink-0" aria-hidden="true" />
                <h2
                  id="mistakes-heading"
                  className="font-display text-lg sm:text-xl font-semibold text-emerald-50"
                >
                  5. Erros comuns e como evitar
                </h2>
              </div>

              <div className="mt-4 space-y-3">
                {lesson.commonMistakes.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-emerald-500/15 bg-[#030705]/85 p-4 space-y-1.5"
                  >
                    <p className="text-sm font-semibold text-amber-200">
                      Erro: {item.mistake}
                    </p>
                    <p className="text-sm leading-relaxed text-emerald-100/80">
                      <span className="font-medium text-emerald-300">Como evitar:</span>{' '}
                      {item.howToAvoid}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 6) Checklist da aula (exercício de aplicação) */}
            <section
              aria-labelledby="checklist-heading"
              className="rounded-2xl border border-emerald-500/20 bg-[#060f0a] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2
                    id="checklist-heading"
                    className="font-display text-lg sm:text-xl font-semibold text-emerald-50"
                  >
                    6. Checklist prático de aplicação
                  </h2>
                  <p className="mt-0.5 text-xs sm:text-sm text-emerald-200/65">
                    Execute cada etapa na prática e marque abaixo. Seu progresso é salvo automaticamente.
                  </p>
                </div>
                <span className="font-mono text-xs sm:text-sm font-semibold text-lime-300 tabular-nums">
                  {checkedCount}/{totalChecklist} ({checklistPct}%)
                </span>
              </div>

              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-emerald-950">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-lime-400 transition-all duration-300"
                  style={{ width: `${checklistPct}%` }}
                />
              </div>

              <ul className="mt-5 space-y-2.5">
                {lesson.checklist.map((item, idx) => {
                  const checked = Boolean(checklistState[idx]);
                  return (
                    <li key={idx}>
                      <button
                        type="button"
                        onClick={() =>
                          onToggleChecklistItem(lesson.id, idx, lesson.checklist.length)
                        }
                        aria-pressed={checked}
                        className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                          checked
                            ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-100'
                            : 'border-emerald-500/15 bg-[#030705]/80 text-emerald-100/85 hover:border-emerald-400/35'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare
                            className="mt-0.5 h-5 w-5 shrink-0 text-lime-300"
                            aria-hidden="true"
                          />
                        ) : (
                          <Square
                            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300/50"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={`text-sm leading-relaxed ${
                            checked ? 'line-through text-emerald-200/70' : ''
                          }`}
                        >
                          {item}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Previous / Next Lesson Navigation */}
            <nav
              aria-label="Navegação entre aulas"
              className="grid grid-cols-1 gap-4 border-t border-emerald-500/15 pt-6 sm:grid-cols-2"
            >
              {prevLesson ? (
                <button
                  type="button"
                  onClick={() => onSelectLesson(prevLesson)}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/20 bg-[#060f0a] p-4 text-left transition-colors hover:border-emerald-400/45"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-emerald-300/70 tabular-nums">
                      Aula anterior · {prevLesson.globalNumber}/{TOTAL_LESSONS}
                    </div>
                    <div className="mt-0.5 truncate font-display text-sm font-semibold text-emerald-50">
                      {prevLesson.title}
                    </div>
                  </div>
                </button>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextLesson ? (
                <button
                  type="button"
                  onClick={() => onSelectLesson(nextLesson)}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-400/30 bg-[#08170f] p-4 text-right transition-colors hover:border-lime-300/60"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-lime-300/80 tabular-nums">
                      Próxima aula · {nextLesson.globalNumber}/{TOTAL_LESSONS}
                    </div>
                    <div className="mt-0.5 truncate font-display text-sm font-semibold text-emerald-50">
                      {nextLesson.title}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-lime-300" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBackToDashboard}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-400/30 bg-[#08170f] p-4 text-right transition-colors hover:border-lime-300/60"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-lime-300/80">Última aula do curso</div>
                    <div className="mt-0.5 font-display text-sm font-semibold text-emerald-50">
                      Voltar para a Área do aluno
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-lime-300" aria-hidden="true" />
                </button>
              )}
            </nav>
          </div>

          {/* Sidebar: Lessons in This Module */}
          <aside className="min-w-0 lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-emerald-500/20 bg-[#060f0a] p-5">
              <div className="text-xs font-medium text-emerald-300 tabular-nums">
                Módulo {module?.id} · {module?.lessons.length} aulas
              </div>
              <h2 className="mt-1 font-display text-base font-semibold text-emerald-50">
                {module?.title}
              </h2>

              <ul className="mt-4 space-y-2">
                {module?.lessons.map((item) => {
                  const active = item.id === lesson.id;
                  const done = completedSet.has(item.id);

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onSelectLesson(item)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                          active
                            ? 'border-lime-400/50 bg-lime-400/10'
                            : 'border-emerald-500/15 bg-[#030705]/75 hover:border-emerald-400/35'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs tabular-nums ${
                            done
                              ? 'bg-emerald-400 text-[#031008] font-bold'
                              : active
                                ? 'bg-lime-300/20 text-lime-300 border border-lime-300/50'
                                : 'bg-emerald-950 text-emerald-300/70'
                          }`}
                        >
                          {done ? (
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                          ) : (
                            item.lessonNumber
                          )}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`text-xs sm:text-sm font-medium leading-snug ${
                              active ? 'text-lime-200' : 'text-emerald-100/85'
                            }`}
                          >
                            {item.title}
                          </div>
                          <div className="mt-1 text-xs text-emerald-300/60 tabular-nums">
                            {item.durationMinutes} min · {item.platform}
                          </div>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
