import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ALL_LESSONS,
  COURSE_MODULES,
  SKILLS_META,
  TOTAL_LESSONS,
} from '../data/courseData';
import { CourseProgressState, Lesson, SkillId } from '../types/course';

const STORAGE_KEY = 'fabrica_canais_ia_progress_v1';

const DEFAULT_STATE: CourseProgressState = {
  completedLessons: [],
  favoriteLessons: [],
  checklistState: {},
  lastVisitedLessonId: null,
};

function readInitialProgress(): CourseProgressState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<CourseProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      favoriteLessons: Array.isArray(parsed.favoriteLessons) ? parsed.favoriteLessons : [],
      checklistState:
        parsed.checklistState && typeof parsed.checklistState === 'object'
          ? parsed.checklistState
          : {},
      lastVisitedLessonId:
        typeof parsed.lastVisitedLessonId === 'string' ? parsed.lastVisitedLessonId : null,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export interface SkillProgressItem {
  id: SkillId;
  label: string;
  description: string;
  completed: number;
  total: number;
  percentage: number;
}

export function useCourseProgress() {
  const [state, setState] = useState<CourseProgressState>(readInitialProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const toggleCompleteLesson = useCallback((lessonId: string): boolean => {
    let becomesCompleted = false;
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      becomesCompleted = !exists;
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId],
      };
    });
    return becomesCompleted;
  }, []);

  const toggleFavoriteLesson = useCallback((lessonId: string): boolean => {
    let becomesFavorite = false;
    setState((prev) => {
      const exists = prev.favoriteLessons.includes(lessonId);
      becomesFavorite = !exists;
      return {
        ...prev,
        favoriteLessons: exists
          ? prev.favoriteLessons.filter((id) => id !== lessonId)
          : [...prev.favoriteLessons, lessonId],
      };
    });
    return becomesFavorite;
  }, []);

  const toggleChecklistItem = useCallback((lessonId: string, itemIndex: number, totalItems: number) => {
    setState((prev) => {
      const current = prev.checklistState[lessonId]
        ? [...prev.checklistState[lessonId]]
        : Array.from({ length: totalItems }, () => false);
      while (current.length < totalItems) current.push(false);
      current[itemIndex] = !current[itemIndex];
      return {
        ...prev,
        checklistState: {
          ...prev.checklistState,
          [lessonId]: current,
        },
      };
    });
  }, []);

  const setLastVisitedLesson = useCallback((lessonId: string) => {
    setState((prev) => ({
      ...prev,
      lastVisitedLessonId: lessonId,
    }));
  }, []);

  const getChecklistForLesson = useCallback(
    (lesson: Lesson): boolean[] => {
      const saved = state.checklistState[lesson.id];
      if (!saved) return Array.from({ length: lesson.checklist.length }, () => false);
      return lesson.checklist.map((_, idx) => Boolean(saved[idx]));
    },
    [state.checklistState]
  );

  const completedSet = useMemo(() => new Set(state.completedLessons), [state.completedLessons]);
  const favoriteSet = useMemo(() => new Set(state.favoriteLessons), [state.favoriteLessons]);

  const completedCount = state.completedLessons.length;
  const overallPercentage =
    TOTAL_LESSONS > 0 ? Math.round((completedCount / TOTAL_LESSONS) * 100) : 0;

  const completedModulesCount = useMemo(
    () =>
      COURSE_MODULES.filter((mod) =>
        mod.lessons.every((lesson) => completedSet.has(lesson.id))
      ).length,
    [completedSet]
  );

  const continueLesson: Lesson = useMemo(() => {
    if (state.lastVisitedLessonId) {
      const visited = ALL_LESSONS.find((l) => l.id === state.lastVisitedLessonId);
      if (visited && !completedSet.has(visited.id)) {
        return visited;
      }
    }
    const nextUncompleted = ALL_LESSONS.find((l) => !completedSet.has(l.id));
    if (nextUncompleted) return nextUncompleted;
    if (state.lastVisitedLessonId) {
      const visited = ALL_LESSONS.find((l) => l.id === state.lastVisitedLessonId);
      if (visited) return visited;
    }
    return ALL_LESSONS[0];
  }, [state.lastVisitedLessonId, completedSet]);

  const skillsProgress: SkillProgressItem[] = useMemo(() => {
    return SKILLS_META.map((skill) => {
      const matchingLessons = ALL_LESSONS.filter((lesson) =>
        lesson.skills.includes(skill.id)
      );
      const total = matchingLessons.length;
      const completed = matchingLessons.filter((lesson) =>
        completedSet.has(lesson.id)
      ).length;
      const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
      return {
        ...skill,
        completed,
        total,
        percentage,
      };
    });
  }, [completedSet]);

  return {
    completedLessons: state.completedLessons,
    favoriteLessons: state.favoriteLessons,
    completedSet,
    favoriteSet,
    completedCount,
    overallPercentage,
    completedModulesCount,
    favoritesCount: state.favoriteLessons.length,
    continueLesson,
    skillsProgress,
    lastVisitedLessonId: state.lastVisitedLessonId,
    toggleCompleteLesson,
    toggleFavoriteLesson,
    toggleChecklistItem,
    setLastVisitedLesson,
    getChecklistForLesson,
  };
}
