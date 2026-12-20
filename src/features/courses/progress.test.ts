import { describe, expect, it } from 'vitest';
import { courseProgress } from './progress';

describe('courseProgress', () => {
  it('counts completed lessons and rounds the percentage', () => {
    expect(courseProgress(['a', 'b', 'c'], new Set(['a']))).toEqual({ done: 1, total: 3, percent: 33 });
  });

  it('ignores completed ids from other courses', () => {
    expect(courseProgress(['a', 'b'], new Set(['a', 'x', 'y'])).done).toBe(1);
  });

  it('returns 0% for a course with no lessons', () => {
    expect(courseProgress([], new Set()).percent).toBe(0);
  });
});
