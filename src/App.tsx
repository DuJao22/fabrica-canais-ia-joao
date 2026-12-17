import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { HeroParallax } from './components/HeroParallax';
import { HowItWorksAndSkills } from './components/HowItWorksAndSkills';
import { LessonPath } from './components/LessonPath';
import { Navbar } from './components/Navbar';
import { StudentDashboard } from './components/StudentDashboard';
import { ToastContainer } from './components/ToastContainer';
import { ALL_LESSONS, TOTAL_LESSONS, TOTAL_MODULES } from './data/courseData';
import { useCourseProgress } from './hooks/useCourseProgress';
import { CourseModule, Lesson, ToastItem } from './types/course';

const LessonView = lazy(() =>
  import('./components/LessonView').then((mod) => ({ default: mod.LessonView }))
);

function parseLessonIdFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (hash.startsWith('#/aula/')) {
    const id = hash.replace('#/aula/', '').trim();
    return ALL_LESSONS.some((l) => l.id === id) ? id : null;
  }
  const path = window.location.pathname;
  if (path.startsWith('/aula/')) {
    const id = path.replace('/aula/', '').replace(/\/+$/, '').trim();
    return ALL_LESSONS.some((l) => l.id === id) ? id : null;
  }
  return null;
}

export default function App() {
  const {
    completedSet,
    favoriteSet,
    completedCount,
    overallPercentage,
    completedModulesCount,
    favoritesCount,
    continueLesson,
    skillsProgress,
    toggleCompleteLesson,
    toggleFavoriteLesson,
    toggleChecklistItem,
    setLastVisitedLesson,
    getChecklistForLesson,
  } = useCourseProgress();

  const [activeLessonId, setActiveLessonId] = useState<string | null>(() =>
    parseLessonIdFromUrl()
  );
  const [focusedModuleId, setFocusedModuleId] = useState<number | null>(null);
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const hash = window.location.hash.replace(/^#/, '');
    if (
      hash === 'inicio' ||
      hash === 'como-funciona' ||
      hash === 'trilha' ||
      hash === 'area-do-aluno'
    ) {
      return hash;
    }
    return null;
  });
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const activeLesson = activeLessonId
    ? ALL_LESSONS.find((l) => l.id === activeLessonId) ?? null
    : null;

  useEffect(() => {
    const handleHashOrPop = () => {
      const lessonFromUrl = parseLessonIdFromUrl();
      setActiveLessonId(lessonFromUrl);
      if (!lessonFromUrl) {
        const section = window.location.hash.replace(/^#/, '');
        if (section) {
          setPendingSectionId(section);
        }
      }
    };
    window.addEventListener('hashchange', handleHashOrPop);
    window.addEventListener('popstate', handleHashOrPop);
    return () => {
      window.removeEventListener('hashchange', handleHashOrPop);
      window.removeEventListener('popstate', handleHashOrPop);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    if (activeLessonId === null && pendingSectionId) {
      const targetId = pendingSectionId;
      setPendingSectionId(null);
      window.requestAnimationFrame(() => {
        scrollToSection(targetId);
      });
    }
  }, [activeLessonId, pendingSectionId, scrollToSection]);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (window.location.pathname !== '/') {
        window.history.replaceState(null, '', `/#${sectionId}`);
      } else {
        window.history.replaceState(null, '', `#${sectionId}`);
      }

      if (activeLessonId !== null) {
        setActiveLessonId(null);
        setPendingSectionId(sectionId);
      } else {
        scrollToSection(sectionId);
      }
    },
    [activeLessonId, scrollToSection]
  );

  const handleOpenLesson = useCallback(
    (lesson: Lesson) => {
      setLastVisitedLesson(lesson.id);
      setActiveLessonId(lesson.id);
      window.history.replaceState(null, '', `/#/aula/${lesson.id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setLastVisitedLesson]
  );

  const handleBackToDashboard = useCallback(() => {
    setActiveLessonId(null);
    window.history.replaceState(null, '', '/#area-do-aluno');
    setPendingSectionId('area-do-aluno');
  }, []);

  const handleStartOrContinue = useCallback(() => {
    if (activeLessonId !== null) {
      handleBackToDashboard();
    } else {
      handleOpenLesson(continueLesson);
    }
  }, [activeLessonId, continueLesson, handleBackToDashboard, handleOpenLesson]);

  const handleSelectModuleFromPath = useCallback((module: CourseModule) => {
    setFocusedModuleId(module.id);
    const target = document.getElementById(`modulo-${module.id}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      const dash = document.getElementById('area-do-aluno');
      dash?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleToggleComplete = useCallback(
    (lessonId: string) => {
      const becomesCompleted = toggleCompleteLesson(lessonId);
      showToast(
        becomesCompleted
          ? 'Aula marcada como concluída!'
          : 'Conclusão da aula removida.'
      );
    },
    [toggleCompleteLesson, showToast]
  );

  const handleToggleFavorite = useCallback(
    (lessonId: string) => {
      const becomesFav = toggleFavoriteLesson(lessonId);
      showToast(
        becomesFav
          ? 'Aula adicionada aos favoritos.'
          : 'Aula removida dos favoritos.'
      );
    },
    [toggleFavoriteLesson, showToast]
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#030705] text-emerald-50">
      <Navbar
        isLessonOpen={activeLesson !== null}
        completedCount={completedCount}
        onNavigateSection={handleNavigateSection}
        onStartOrContinue={handleStartOrContinue}
      />

      {activeLesson ? (
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
              <div className="h-8 w-48 animate-pulse rounded-xl bg-emerald-950/60" />
              <div className="mt-6 h-64 animate-pulse rounded-2xl border border-emerald-500/15 bg-[#060f0a]" />
            </div>
          }
        >
          <LessonView
            lesson={activeLesson}
            isCompleted={completedSet.has(activeLesson.id)}
            isFavorite={favoriteSet.has(activeLesson.id)}
            checklistState={getChecklistForLesson(activeLesson)}
            completedSet={completedSet}
            onBackToDashboard={handleBackToDashboard}
            onSelectLesson={handleOpenLesson}
            onToggleComplete={handleToggleComplete}
            onToggleFavorite={handleToggleFavorite}
            onToggleChecklistItem={toggleChecklistItem}
            onCopySuccess={showToast}
          />
        </Suspense>
      ) : (
        <main>
          <HeroParallax
            completedCount={completedCount}
            overallPercentage={overallPercentage}
            onStartNow={() => handleOpenLesson(continueLesson)}
            onViewModules={() => handleNavigateSection('trilha')}
          />

          <HowItWorksAndSkills />

          <LessonPath
            completedSet={completedSet}
            currentModuleId={continueLesson.moduleId}
            overallPercentage={overallPercentage}
            onSelectModule={handleSelectModuleFromPath}
          />

          <StudentDashboard
            completedSet={completedSet}
            favoriteSet={favoriteSet}
            completedCount={completedCount}
            overallPercentage={overallPercentage}
            completedModulesCount={completedModulesCount}
            favoritesCount={favoritesCount}
            continueLesson={continueLesson}
            skillsProgress={skillsProgress}
            focusedModuleId={focusedModuleId}
            onOpenLesson={handleOpenLesson}
            onToggleComplete={handleToggleComplete}
            onToggleFavorite={handleToggleFavorite}
            onCopySuccess={showToast}
            getChecklistForLesson={getChecklistForLesson}
          />
        </main>
      )}

      <footer className="border-t border-emerald-500/15 bg-[#020503] py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <div className="font-display text-base font-bold text-emerald-50">
              Fábrica de Canais com IA
            </div>
            <p className="mt-1 text-xs text-emerald-200/60">
              Currículo prático em {TOTAL_MODULES} módulos e {TOTAL_LESSONS} aulas para
              aprendizagem, processo e consistência.
            </p>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-6 text-xs text-emerald-200/70"
          >
            <button
              type="button"
              onClick={() => handleNavigateSection('inicio')}
              className="hover:text-emerald-200 transition-colors"
            >
              Início
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSection('como-funciona')}
              className="hover:text-emerald-200 transition-colors"
            >
              Como funciona
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSection('trilha')}
              className="hover:text-emerald-200 transition-colors"
            >
              Trilha
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSection('area-do-aluno')}
              className="hover:text-emerald-200 transition-colors"
            >
              Área do aluno
            </button>
          </nav>
        </div>
      </footer>

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
