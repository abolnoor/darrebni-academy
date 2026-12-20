import 'server-only';
import type { Locale } from '@/i18n/routing';

export type Level = 'beginner' | 'intermediate' | 'advanced';
export type Lesson = { id: string; title: Record<Locale, string> };
export type Course = {
  id: string;
  slug: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  level: Level;
  lessons: Lesson[];
};

// Stand-in for a real API or database. The rest of the app would not change.
const courses: Course[] = [
  {
    id: 'c1',
    slug: 'react-basics',
    title: { ar: 'أساسيات React', en: 'React basics' },
    summary: { ar: 'المكونات والحالة والخطافات', en: 'Components, state and hooks' },
    level: 'beginner',
    lessons: [
      { id: 'c1-l1', title: { ar: 'ما هي المكونات؟', en: 'What are components?' } },
      { id: 'c1-l2', title: { ar: 'الحالة والأحداث', en: 'State and events' } },
      { id: 'c1-l3', title: { ar: 'الخطافات', en: 'Hooks' } },
    ],
  },
  {
    id: 'c2',
    slug: 'nextjs-app-router',
    title: { ar: 'Next.js و App Router', en: 'Next.js App Router' },
    summary: {
      ar: 'مكونات الخادم والتخزين المؤقت وإجراءات الخادم',
      en: 'Server Components, caching and Server Actions',
    },
    level: 'intermediate',
    lessons: [
      { id: 'c2-l1', title: { ar: 'التوجيه والتخطيطات', en: 'Routing and layouts' } },
      { id: 'c2-l2', title: { ar: 'مكونات الخادم والعميل', en: 'Server and Client Components' } },
      { id: 'c2-l3', title: { ar: 'جلب البيانات', en: 'Data fetching' } },
      { id: 'c2-l4', title: { ar: 'إجراءات الخادم', en: 'Server Actions' } },
    ],
  },
  {
    id: 'c3',
    slug: 'typescript-deep-dive',
    title: { ar: 'TypeScript بعمق', en: 'TypeScript deep dive' },
    summary: { ar: 'الأنواع العامة والاتحادات المميزة', en: 'Generics and discriminated unions' },
    level: 'advanced',
    lessons: [
      { id: 'c3-l1', title: { ar: 'الأنواع العامة', en: 'Generics' } },
      { id: 'c3-l2', title: { ar: 'أنواع الأدوات', en: 'Utility types' } },
    ],
  },
  {
    id: 'c4',
    slug: 'ui-ux-design',
    title: { ar: 'تصميم واجهات المستخدم', en: 'UI/UX design' },
    summary: { ar: 'مبادئ التصميم وتجربة المستخدم', en: 'Design principles and user experience' },
    level: 'beginner',
    lessons: [
      { id: 'c4-l1', title: { ar: 'مبادئ التصميم', en: 'Design principles' } },
      { id: 'c4-l2', title: { ar: 'التصميم للغة العربية', en: 'Designing for Arabic (RTL)' } },
      { id: 'c4-l3', title: { ar: 'إمكانية الوصول', en: 'Accessibility' } },
    ],
  },
  {
    id: 'c5',
    slug: 'laravel-apis',
    title: { ar: 'واجهات برمجية بـ Laravel', en: 'APIs with Laravel' },
    summary: { ar: 'بناء واجهات REST آمنة', en: 'Building secure REST APIs' },
    level: 'intermediate',
    lessons: [
      { id: 'c5-l1', title: { ar: 'المسارات والمتحكمات', en: 'Routes and controllers' } },
      { id: 'c5-l2', title: { ar: 'المصادقة', en: 'Authentication' } },
    ],
  },
  {
    id: 'c6',
    slug: 'data-analysis',
    title: { ar: 'تحليل البيانات', en: 'Data analysis' },
    summary: { ar: 'من الجداول إلى الرسوم البيانية', en: 'From spreadsheets to charts' },
    level: 'beginner',
    lessons: [{ id: 'c6-l1', title: { ar: 'تنظيف البيانات', en: 'Cleaning data' } }],
  },
];

// Demo only: lives in server memory, resets on restart, not shared between instances.
const completed = new Map<string, Set<string>>(); // userId -> completed lesson ids

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms)); // simulate the network

export async function listCourses(q = ''): Promise<Course[]> {
  await delay(200);
  const term = q.trim().toLowerCase();
  if (!term) return courses;
  return courses.filter(c => Object.values(c.title).some(t => t.toLowerCase().includes(term)));
}

export async function getCourse(slug: string): Promise<Course | null> {
  await delay(150);
  return courses.find(c => c.slug === slug) ?? null;
}

export async function getCompleted(userId: string): Promise<Set<string>> {
  return new Set(completed.get(userId) ?? []);
}

export async function setLessonDone(userId: string, lessonId: string, done: boolean): Promise<void> {
  await delay(400);
  const set = completed.get(userId) ?? new Set<string>();
  if (done) set.add(lessonId);
  else set.delete(lessonId);
  completed.set(userId, set);
}

export async function addCourse(input: Omit<Course, 'id' | 'lessons'>): Promise<Course> {
  const course: Course = { ...input, id: crypto.randomUUID(), lessons: [] };
  courses.push(course);
  return course;
}

// Stands in for the logged-in user's id until real authentication is added.
export const DEMO_USER = 'demo-user';
