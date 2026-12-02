import {
  Award,
  BookOpenCheck,
  GraduationCap,
  MessageCircleQuestion,
  NotebookPen,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

export interface CredentialItem {
  title: string;
  detail: string;
  icon: LucideIcon;
}

export interface ApproachPillar {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const CREDENTIALS: CredentialItem[] = [
  {
    title: 'M.Sc. in Zoology & B.Ed.',
    detail: 'Formal training in curriculum design',
    icon: GraduationCap,
  },
  {
    title: 'ICSE & CBSE Specialist (Classes 5–12)',
    detail: 'Deep familiarity with board rubrics, unseen comprehension, and literature texts',
    icon: BookOpenCheck,
  },
  {
    title: 'Dedicated 1-on-1 & Small-Batch Mentoring',
    detail: 'Personalised pacing focused on steady term-over-term score and writing improvement',
    icon: Award,
  },
];

export const TEACHING_APPROACH: ApproachPillar[] = [
  {
    step: '01',
    title: 'Clarity Before Memorisation',
    description:
      'Grammar rules, unseen passages, and poems are broken down into simple, logical patterns so students understand why an answer works rather than cramming templates.',
    icon: Sparkles,
  },
  {
    step: '02',
    title: 'Handwritten Notes & Weekly Practice',
    description:
      'Every chapter comes with crisp, custom notes, keyword framing for board answers, and regular timed worksheets with line-by-line feedback.',
    icon: NotebookPen,
  },
  {
    step: '03',
    title: 'Unrushed Doubt-Clearing',
    description:
      'Classes adapt to how each student actually thinks—giving quieter learners space to ask questions freely until every concept feels natural.',
    icon: MessageCircleQuestion,
  },
];