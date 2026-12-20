import { describe, expect, it } from 'vitest';
import { NewCourseSchema } from './schemas';

const valid = {
  slug: 'react-101',
  titleAr: 'رياكت ١٠١',
  titleEn: 'React 101',
  summaryAr: 'مقدمة شاملة إلى رياكت',
  summaryEn: 'A full introduction to React',
  level: 'beginner',
};

describe('NewCourseSchema', () => {
  it('accepts a valid course', () => {
    expect(NewCourseSchema.safeParse(valid).success).toBe(true);
  });

  it('rejects a slug with spaces or capitals', () => {
    expect(NewCourseSchema.safeParse({ ...valid, slug: 'React 101' }).success).toBe(false);
  });

  it('rejects an unknown level', () => {
    expect(NewCourseSchema.safeParse({ ...valid, level: 'expert' }).success).toBe(false);
  });

  it('trims whitespace before checking length', () => {
    expect(NewCourseSchema.safeParse({ ...valid, titleEn: '   ab   ' }).success).toBe(false);
  });
});
