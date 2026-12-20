export type Progress = { done: number; total: number; percent: number };

export function courseProgress(lessonIds: string[], completed: Set<string>): Progress {
  const done = lessonIds.filter(id => completed.has(id)).length;
  const total = lessonIds.length;
  return { done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}
