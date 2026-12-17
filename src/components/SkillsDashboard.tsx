import { SkillProgressItem } from '../hooks/useCourseProgress';

interface SkillsDashboardProps {
  skills: SkillProgressItem[];
}

export function SkillsDashboard({ skills }: SkillsDashboardProps) {
  return (
    <div className="rounded-2xl border border-emerald-500/20 bg-[#060f0a]/90 p-5 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-lg sm:text-xl font-semibold text-emerald-50">
            Painel de habilidades
          </h3>
          <p className="text-xs sm:text-sm text-emerald-200/65">
            Progresso calculado automaticamente com base nas aulas concluídas em cada
            competência.
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill) => {
          const radius = 18;
          const circumference = 2 * Math.PI * radius;
          const strokeDashoffset =
            circumference - (skill.percentage / 100) * circumference;

          return (
            <div
              key={skill.id}
              className="rounded-xl border border-emerald-500/15 bg-[#040906]/90 p-4 transition-colors hover:border-emerald-400/30"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-display text-sm font-semibold text-emerald-50 truncate">
                    {skill.label}
                  </div>
                  <div className="mt-0.5 text-xs text-emerald-300/70 tabular-nums">
                    {skill.completed}/{skill.total} aulas
                  </div>
                </div>

                {/* Progress Ring */}
                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
                  <svg className="h-11 w-11 -rotate-90" viewBox="0 0 44 44">
                    <circle
                      cx="22"
                      cy="22"
                      r={radius}
                      fill="none"
                      stroke="rgba(52, 211, 153, 0.12)"
                      strokeWidth="3.5"
                    />
                    <circle
                      cx="22"
                      cy="22"
                      r={radius}
                      fill="none"
                      stroke={skill.percentage === 100 ? '#a3e635' : '#34d399'}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      className="transition-all duration-300"
                    />
                  </svg>
                  <span className="absolute font-mono text-[10px] font-semibold text-emerald-100 tabular-nums">
                    {skill.percentage}%
                  </span>
                </div>
              </div>

              {/* Horizontal Progress Bar */}
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-emerald-950">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-lime-400 transition-all duration-300"
                  style={{ width: `${skill.percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
