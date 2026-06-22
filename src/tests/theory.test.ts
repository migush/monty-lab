import { describe, expect, it } from 'vitest';
import { getTheorySection, theorySections } from '../content/theory';

describe('theory content', () => {
  it('includes conditional probability and Bayes sections', () => {
    const ids = theorySections.map((s) => s.id);
    expect(ids).toContain('conditional-probability');
    expect(ids).toContain('bayes-theorem');
    expect(ids).toContain('monty-hall-bayes');
  });

  it('each section has plain-language content', () => {
    for (const section of theorySections) {
      expect(section.simple.length).toBeGreaterThan(20);
      expect(section.title.length).toBeGreaterThan(0);
    }
  });

  it('Bayes section includes worked examples', () => {
    const bayes = getTheorySection('bayes-theorem');
    expect(bayes?.examples?.length).toBeGreaterThanOrEqual(2);
    expect(bayes?.maths).toMatch(/P\(H/);
  });

  it('Monty Hall Bayes section references switching probability', () => {
    const monty = getTheorySection('monty-hall-bayes');
    expect(monty?.simple).toMatch(/2\/3|two thirds/i);
  });
});
