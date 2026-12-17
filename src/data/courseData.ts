import { CourseModule, Lesson, SkillMeta } from '../types/course';
import { MODULES_PART_1 } from './modules/part1';
import { MODULES_PART_2 } from './modules/part2';
import { MODULES_PART_3 } from './modules/part3';
import { MODULES_PART_4 } from './modules/part4';

export const REFERRAL_CODE = 'DXNLXV';
export const REFERRAL_BENEFIT_TEXT =
  'Benefício informado: 1 milhão de tokens ao usar o código de indicação DXNLXV.';
export const REFERRAL_DISCLAIMER_TEXT =
  'Trata-se apenas do benefício informado para ativação na ferramenta indicada, sujeito às regras da plataforma e sem garantia de resultados.';

export const SKILLS_META: SkillMeta[] = [
  {
    id: 'muse',
    label: 'Muse',
    description:
      'Configuração do assistente, instruções personalizadas, contexto fixo e prompts estruturados.',
  },
  {
    id: 'roteiro',
    label: 'Roteiro',
    description:
      'Hooks dos 3 primeiros segundos, estrutura de retenção, storytelling e CTAs naturais.',
  },
  {
    id: 'producao',
    label: 'Produção',
    description:
      'Fluxo completo ideia-roteiro-produção, voz, ritmo de edição, legendas, capas e revisão.',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    description:
      'Bio estratégica, Reels de descoberta, carrosséis salváveis, Stories e rotina semanal.',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    description:
      'Posicionamento, séries nativas, busca interna (SEO) e testes disciplinados no TikTok.',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    description:
      'Shorts até 58s, vídeos longos por capítulos, títulos honestos, descrições e SEO básico.',
  },
  {
    id: 'automacao',
    label: 'Automação',
    description:
      'Calendário de 30 dias, produção em lote (batching), templates e reaproveitamento.',
  },
  {
    id: 'afiliados',
    label: 'Afiliados',
    description:
      'Shopee, Mercado Livre e TikTok Shop com reviews honestos, #publi e respeito às políticas.',
  },
];

export const COURSE_MODULES: CourseModule[] = [
  ...MODULES_PART_1,
  ...MODULES_PART_2,
  ...MODULES_PART_3,
  ...MODULES_PART_4,
];

export const ALL_LESSONS: Lesson[] = COURSE_MODULES.flatMap((m) => m.lessons);
export const TOTAL_MODULES = COURSE_MODULES.length;
export const TOTAL_LESSONS = ALL_LESSONS.length;
