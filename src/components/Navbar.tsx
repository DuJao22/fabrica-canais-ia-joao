import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  isLessonOpen: boolean;
  completedCount: number;
  onNavigateSection: (sectionId: string) => void;
  onStartOrContinue: () => void;
}

export function Navbar({
  isLessonOpen,
  completedCount,
  onNavigateSection,
  onStartOrContinue,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'inicio', label: 'Início' },
    { id: 'como-funciona', label: 'Como funciona' },
    { id: 'trilha', label: 'Trilha' },
    { id: 'area-do-aluno', label: 'Área do aluno' },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-500/15 bg-[#030705]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('inicio');
          }}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-emerald-50 whitespace-nowrap shrink-0 transition-colors hover:text-emerald-300"
        >
          Fábrica de Canais com IA
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-emerald-100/75"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-emerald-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-emerald-400 after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onStartOrContinue();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-emerald-400 px-4 py-2 text-xs font-semibold text-[#031008] transition-all duration-150 hover:bg-lime-300 active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            {isLessonOpen
              ? 'Voltar ao painel'
              : completedCount > 0
                ? 'Continuar aula'
                : 'Começar agora'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-950/30 text-emerald-100 md:hidden transition-colors hover:border-emerald-400/40"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-emerald-500/15 bg-[#040a07]/95 px-4 py-4 md:hidden backdrop-blur-xl">
          <nav aria-label="Menu móvel" className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="flex min-h-[44px] w-full items-center rounded-xl px-3 text-left text-sm font-medium text-emerald-100/85 transition-colors hover:bg-emerald-500/10 hover:text-emerald-200"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onStartOrContinue();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-[#031008] transition-colors hover:bg-lime-300"
            >
              {isLessonOpen
                ? 'Voltar ao painel'
                : completedCount > 0
                  ? 'Continuar aula'
                  : 'Começar agora'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
