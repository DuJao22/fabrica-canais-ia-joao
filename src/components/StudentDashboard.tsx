import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Play,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  COURSE_MODULES,
  TOTAL_LESSONS,
  TOTAL_MODULES,
} from '../data/courseData';
import { SkillProgressItem } from '../hooks/useCourseProgress';
import { CourseModule, Lesson, Platform } from '../types/course';
import { ReferralCodeCard } from './ReferralCodeCard';
import { SkillsDashboard } from './SkillsDashboard';

interface StudentDashboardProps {
  completedSet: Set<string>;
  favoriteSet: Set<string>;
  completedCount: number;
  overallPercentage: number;
  completedModulesCount: number;
  favoritesCount: number;
  continueLesson: Lesson;
  skillsProgress: SkillProgressItem[];
  focusedModuleId: number | null;
  onOpenLesson: (lesson: Lesson) => void;
  onToggleComplete: (lessonId: string) => void;
  onToggleFavorite: (lessonId: string) => void;
  onCopySuccess: (message: string) => void;
  getChecklistForLesson: (lesson: Lesson) => boolean[];
}

const PLATFORMS: Array<'Todas' | Platform> = [
  'Todas',
  'Instagram',
  'TikTok',
  'YouTube',
  'Geral',
];

export function StudentDashboard({
  completedSet,
  favoriteSet,
  completedCount,
  overallPercentage,
  completedModulesCount,
  favoritesCount,
  continueLesson,
  skillsProgress,
  focusedModuleId,
  onOpenLesson,
  onToggleComplete,
  onToggleFavorite,
  onCopySuccess,
  getChecklistForLesson,
}: StudentDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<'Todas' | Platform>('Todas');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [collapsedModules, setCollapsedModules] = useState<Record<number, boolean>>({});

  // When user clicks a module in the Trilha, expand that module and scroll into view
  useEffect(() => {
    if (focusedModuleId === null) return;
    setCollapsedModules((prev) => ({
      ...prev,
      [focusedModuleId]: false,
    }));
    const target = document.getElementById(`modulo-${focusedModuleId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [focusedModuleId]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isFiltering =
    normalizedQuery.length > 0 || platformFilter !== 'Todas' || onlyFavorites;

  const filteredModules = useMemo(() => {
    return COURSE_MODULES.map((mod) => {
      const moduleMatchesQuery =
        normalizedQuery.length > 0 &&
        (mod.title.toLowerCase().includes(normalizedQuery) ||
          mod.summary.toLowerCase().includes(normalizedQuery) ||
          `módulo ${mod.id}`.includes(normalizedQuery) ||
          `modulo ${mod.id}`.includes(normalizedQuery));

      const lessons = mod.lessons.filter((lesson) => {
        if (onlyFavorites && !favoriteSet.has(lesson.id)) return false;
        if (platformFilter !== 'Todas' && lesson.platform !== platformFilter) return false;
        if (normalizedQuery.length > 0 && !moduleMatchesQuery) {
          const textMatch =
            lesson.title.toLowerCase().includes(normalizedQuery) ||
            lesson.objective.toLowerCase().includes(normalizedQuery) ||
            lesson.description.toLowerCase().includes(normalizedQuery) ||
            lesson.platform.toLowerCase().includes(normalizedQuery) ||
            lesson.musePrompt.toLowerCase().includes(normalizedQuery) ||
            lesson.whatYouWillLearn.some((w) =>
              w.toLowerCase().includes(normalizedQuery)
            ) ||
            lesson.practicalExample.channelName
              .toLowerCase()
              .includes(normalizedQuery);
          if (!textMatch) return false;
        }
        return true;
      });

      return { ...mod, lessons };
    }).filter((mod) => mod.lessons.length > 0);
  }, [normalizedQuery, platformFilter, onlyFavorites, favoriteSet]);

  const totalMatchingLessons = useMemo(
    () => filteredModules.reduce((acc, m) => acc + m.lessons.length, 0),
    [filteredModules]
  );

  const toggleModuleCollapse = (moduleId: number) => {
    setCollapsedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  const expandAll = () => setCollapsedModules({});
  const collapseAll = () => {
    const all: Record<number, boolean> = {};
    COURSE_MODULES.forEach((m) => {
      all[m.id] = true;
    });
    setCollapsedModules(all);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setPlatformFilter('Todas');
    setOnlyFavorites(false);
  };

  const continueModule = COURSE_MODULES.find((m) => m.id === continueLesson.moduleId);
  const activationLesson = COURSE_MODULES[0].lessons[2];

  return (
    <section
      id="area-do-aluno"
      className="relative bg-[#030705] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Dashboard Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-emerald-300">Área do aluno</p>
            <h2
              className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-emerald-50"
              style={{ textWrap: 'balance' }}
            >
              Painel de estudos e currículo completo
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-emerald-100/70">
              Acompanhe seu avanço pelos {TOTAL_MODULES} módulos e {TOTAL_LESSONS} aulas.
              Suas conclusões, favoritos e checklists ficam salvos localmente no seu
              navegador.
            </p>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-emerald-200/70">
            <span>Progresso salvo automaticamente no navegador</span>
          </div>
        </div>

        {/* KPI / Statistics Strip */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-emerald-500/20 bg-[#060f0a] p-5">
            <div className="text-xs text-emerald-200/65">Progresso geral</div>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <span className="font-display text-2xl sm:text-3xl font-bold text-lime-300 tabular-nums">
                {overallPercentage}%
              </span>
              <span className="text-xs text-emerald-300/70 tabular-nums">
                de 100%
              </span>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-emerald-950">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-lime-400 transition-all duration-300"
                style={{ width: `${overallPercentage}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-500/20 bg-[#060f0a] p-5">
            <div className="text-xs text-emerald-200/65">Aulas concluídas</div>
            <div className="mt-2 flex items-baseline gap-1.5 font-display text-2xl sm:text-3xl font-bold text-emerald-50 tabular-nums">
              <span>{completedCount}</span>
              <span className="text-base font-medium text-emerald-300/60">
                / {TOTAL_LESSONS}
              </span>
            </div>
            <div className="mt-2 text-xs text-emerald-300/70">
              {TOTAL_LESSONS - completedCount} aulas restantes
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-500/20 bg-[#060f0a] p-5">
            <div className="text-xs text-emerald-200/65">Módulos concluídos</div>
            <div className="mt-2 flex items-baseline gap-1.5 font-display text-2xl sm:text-3xl font-bold text-emerald-50 tabular-nums">
              <span>{completedModulesCount}</span>
              <span className="text-base font-medium text-emerald-300/60">
                / {TOTAL_MODULES}
              </span>
            </div>
            <div className="mt-2 text-xs text-emerald-300/70">
              Sequência completa do curso
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-500/20 bg-[#060f0a] p-5">
            <div className="text-xs text-emerald-200/65">Aulas favoritas</div>
            <div className="mt-2 flex items-baseline gap-1.5 font-display text-2xl sm:text-3xl font-bold text-emerald-300 tabular-nums">
              <span>{favoritesCount}</span>
            </div>
            <div className="mt-2 text-xs text-emerald-300/70">
              Marcadas para revisão rápida
            </div>
          </div>
        </div>

        {/* Continue Where You Left Off Card */}
        <div className="glass-surface rounded-2xl border border-emerald-400/30 p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-300">
                <span className="font-medium">
                  {completedCount === 0
                    ? 'Ponto de partida recomendado'
                    : completedCount === TOTAL_LESSONS
                      ? 'Curso completo · Revisar aula'
                      : 'Continue de onde parou'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  Módulo {continueLesson.moduleId} · Aula {continueLesson.globalNumber} de{' '}
                  {TOTAL_LESSONS}
                </span>
                <span aria-hidden="true">·</span>
                <span>{continueLesson.durationMinutes} min</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-emerald-50">
                {continueLesson.title}
              </h3>
              <p className="max-w-2xl text-sm text-emerald-100/75">
                {continueModule?.title} — {continueLesson.objective}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenLesson(continueLesson)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-[#031008] transition-all duration-150 hover:bg-lime-300 active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Abrir aula agora</span>
            </button>
          </div>
        </div>

        {/* Module 1 Highlight Card with DXNLXV */}
        <ReferralCodeCard
          onCopySuccess={onCopySuccess}
          onOpenActivationLesson={() => onOpenLesson(activationLesson)}
        />

        {/* Skills Progress Dashboard */}
        <SkillsDashboard skills={skillsProgress} />

        {/* Search, Platform Filter & Favorites Controls */}
        <div className="rounded-2xl border border-emerald-500/20 bg-[#060f0a]/90 p-5 sm:p-6 space-y-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-xl">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-300/60"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por aula, módulo, ferramenta ou tema..."
                aria-label="Buscar aulas ou módulos"
                className="min-h-[44px] w-full rounded-xl border border-emerald-500/25 bg-[#030705] pl-10 pr-10 text-sm text-emerald-50 placeholder:text-emerald-200/40 transition-colors focus:border-emerald-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-emerald-300/70 hover:bg-emerald-500/15 hover:text-emerald-100"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Platform Segmented Filter + Favorites */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                role="group"
                aria-label="Filtrar por plataforma"
                className="flex flex-wrap items-center gap-1 rounded-xl border border-emerald-500/20 bg-[#030705] p-1"
              >
                {PLATFORMS.map((plat) => {
                  const active = platformFilter === plat;
                  return (
                    <button
                      key={plat}
                      type="button"
                      onClick={() => setPlatformFilter(plat)}
                      aria-pressed={active}
                      className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-emerald-400 text-[#031008] font-semibold'
                          : 'text-emerald-100/75 hover:bg-emerald-500/10 hover:text-emerald-100'
                      }`}
                    >
                      {plat}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setOnlyFavorites((prev) => !prev)}
                aria-pressed={onlyFavorites}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  onlyFavorites
                    ? 'border-lime-400/60 bg-lime-400/15 text-lime-200'
                    : 'border-emerald-500/20 bg-[#030705] text-emerald-100/75 hover:border-emerald-400/40 hover:text-emerald-100'
                }`}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${onlyFavorites ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
                <span>Favoritas ({favoritesCount})</span>
              </button>
            </div>
          </div>

          {/* Results Summary & Collapse Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-emerald-500/15 pt-4 text-xs text-emerald-200/70">
            <div className="tabular-nums">
              Exibindo <strong className="text-emerald-100">{totalMatchingLessons}</strong>{' '}
              {totalMatchingLessons === 1 ? 'aula' : 'aulas'} em{' '}
              <strong className="text-emerald-100">{filteredModules.length}</strong>{' '}
              {filteredModules.length === 1 ? 'módulo' : 'módulos'}
            </div>

            <div className="flex items-center gap-3">
              {isFiltering && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-lime-300 transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Limpar filtros</span>
                </button>
              )}
              <button
                type="button"
                onClick={expandAll}
                className="text-emerald-200/75 hover:text-emerald-100 transition-colors"
              >
                Expandir todos
              </button>
              <span aria-hidden="true" className="text-emerald-500/30">
                |
              </span>
              <button
                type="button"
                onClick={collapseAll}
                className="text-emerald-200/75 hover:text-emerald-100 transition-colors"
              >
                Recolher todos
              </button>
            </div>
          </div>

          {/* Modules & Lessons List or Empty State */}
          {filteredModules.length === 0 ? (
            <div className="rounded-2xl border border-emerald-500/15 bg-[#030705]/80 px-6 py-14 text-center">
              <p className="font-display text-lg font-semibold text-emerald-50">
                Nenhuma aula encontrada com esses filtros
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-emerald-200/65">
                {onlyFavorites && favoritesCount === 0
                  ? 'Você ainda não marcou nenhuma aula como favorita. Clique no ícone de favorito em qualquer aula para salvá-la aqui.'
                  : 'Tente buscar por outro termo ou redefinir o filtro de plataforma.'}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-xl bg-emerald-400 px-4 py-2 text-sm font-semibold text-[#031008] transition-colors hover:bg-lime-300"
              >
                Mostrar todas as {TOTAL_LESSONS} aulas
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredModules.map((mod) => (
                <ModuleAccordion
                  key={mod.id}
                  module={mod}
                  isCollapsed={isFiltering ? false : Boolean(collapsedModules[mod.id])}
                  completedSet={completedSet}
                  favoriteSet={favoriteSet}
                  onToggleCollapse={() => toggleModuleCollapse(mod.id)}
                  onOpenLesson={onOpenLesson}
                  onToggleComplete={onToggleComplete}
                  onToggleFavorite={onToggleFavorite}
                  getChecklistForLesson={getChecklistForLesson}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface ModuleAccordionProps {
  module: CourseModule;
  isCollapsed: boolean;
  completedSet: Set<string>;
  favoriteSet: Set<string>;
  onToggleCollapse: () => void;
  onOpenLesson: (lesson: Lesson) => void;
  onToggleComplete: (lessonId: string) => void;
  onToggleFavorite: (lessonId: string) => void;
  getChecklistForLesson: (lesson: Lesson) => boolean[];
}

function ModuleAccordion({
  module,
  isCollapsed,
  completedSet,
  favoriteSet,
  onToggleCollapse,
  onOpenLesson,
  onToggleComplete,
  onToggleFavorite,
  getChecklistForLesson,
}: ModuleAccordionProps) {
  const fullModule = COURSE_MODULES.find((m) => m.id === module.id) ?? module;
  const completedInMod = fullModule.lessons.filter((l) => completedSet.has(l.id)).length;
  const totalInMod = fullModule.lessons.length;
  const isModuleDone = completedInMod === totalInMod && totalInMod > 0;

  return (
    <div
      id={`modulo-${module.id}`}
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-emerald-500/20 bg-[#040a07]/90"
    >
      <button
        type="button"
        onClick={onToggleCollapse}
        aria-expanded={!isCollapsed}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-emerald-500/[0.04]"
      >
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-emerald-300/75">
            <span className="font-mono font-semibold text-lime-300 tabular-nums">
              Módulo {String(module.id).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {completedInMod}/{totalInMod} concluídas
            </span>
            <span aria-hidden="true">·</span>
            <span>{module.platformFocus}</span>
            {isModuleDone && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-emerald-300">Concluído</span>
              </>
            )}
          </div>
          <h3 className="font-display text-base sm:text-lg font-semibold text-emerald-50">
            {module.title}
          </h3>
        </div>

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-[#07110b] text-emerald-200">
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
      </button>

      {!isCollapsed && (
        <div className="border-t border-emerald-500/15 divide-y divide-emerald-500/10">
          {module.lessons.map((lesson) => {
            const isCompleted = completedSet.has(lesson.id);
            const isFavorite = favoriteSet.has(lesson.id);
            const checklist = getChecklistForLesson(lesson);
            const checkedCount = checklist.filter(Boolean).length;

            return (
              <div
                key={lesson.id}
                className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-emerald-500/[0.03] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  {/* Complete checkbox button */}
                  <button
                    type="button"
                    onClick={() => onToggleComplete(lesson.id)}
                    aria-label={
                      isCompleted
                        ? `Desmarcar conclusão da aula ${lesson.title}`
                        : `Marcar aula ${lesson.title} como concluída`
                    }
                    aria-pressed={isCompleted}
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-150 ${
                      isCompleted
                        ? 'border-emerald-400 bg-emerald-400 text-[#031008]'
                        : 'border-emerald-500/30 bg-[#030705] text-transparent hover:border-emerald-400/70'
                    }`}
                  >
                    <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                  </button>

                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lesson)}
                      className="text-left group"
                    >
                      <span className="font-mono text-xs text-emerald-300/70 tabular-nums mr-2">
                        Aula {String(lesson.globalNumber).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-display text-sm sm:text-base font-medium transition-colors group-hover:text-emerald-300 ${
                          isCompleted ? 'text-emerald-200/80' : 'text-emerald-50'
                        }`}
                      >
                        {lesson.title}
                      </span>
                    </button>

                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-emerald-200/60">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {lesson.durationMinutes} min
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{lesson.platform}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        Checklist {checkedCount}/{lesson.checklist.length}
                      </span>
                      {lesson.hasReferralBox && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-lime-300">Código DXNLXV</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 shrink-0 pl-12 sm:pl-0">
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(lesson.id)}
                    aria-label={
                      isFavorite
                        ? `Remover ${lesson.title} dos favoritos`
                        : `Adicionar ${lesson.title} aos favoritos`
                    }
                    aria-pressed={isFavorite}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                      isFavorite
                        ? 'border-lime-400/50 bg-lime-400/15 text-lime-300'
                        : 'border-emerald-500/20 bg-[#030705] text-emerald-300/60 hover:border-emerald-400/40 hover:text-emerald-200'
                    }`}
                  >
                    <Bookmark
                      className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson)}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-950/35 px-3.5 py-2 text-xs font-semibold text-emerald-100 transition-colors hover:border-emerald-400/55 hover:bg-emerald-900/45 whitespace-nowrap shrink-0"
                  >
                    Estudar aula
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
