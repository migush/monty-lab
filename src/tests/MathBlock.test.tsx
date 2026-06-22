import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MathBlock, buildMontyHallFormulas, renderLatex } from '../components/education/MathBlock';

describe('MathBlock', () => {
  it('renders LaTeX to HTML with katex class', () => {
    render(<MathBlock latex={String.raw`P(A \mid B) = \frac{1}{3}`} />);
    expect(document.querySelector('.katex')).toBeTruthy();
    expect(screen.getByLabelText(/Mathematical formula/i)).toBeInTheDocument();
  });

  it('builds Monty Hall formulas for classic config', () => {
    const { combined } = buildMontyHallFormulas(1, 3, 1);
    const html = renderLatex(combined);
    expect(html).toContain('katex');
    expect(html).toContain('frac');
  });
});
