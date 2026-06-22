import { useMemo } from 'react';
import katex from 'katex';
import styles from './MathBlock.module.css';

export interface MathBlockProps {
  /** LaTeX source string */
  latex: string;
  /** Display mode (centered block) vs inline */
  display?: boolean;
  className?: string;
}

export function MathBlock({ latex, display = true, className }: MathBlockProps) {
  const html = useMemo(() => renderLatex(latex, display), [latex, display]);

  const Tag = display ? 'div' : 'span';
  const classes = [
    display ? styles.display : styles.inline,
    'math-block',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag
      className={classes}
      dangerouslySetInnerHTML={{ __html: html }}
      aria-label={`Mathematical formula: ${latex}`}
    />
  );
}

export function MathInline({ latex }: { latex: string }) {
  return <MathBlock latex={latex} display={false} />;
}

export function renderLatex(latex: string, displayMode = true): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
      trust: false,
    });
  } catch {
    return latex;
  }
}

/** Build stay/switch probability LaTeX for a concrete configuration */
export function buildMontyHallFormulas(
  cars: number,
  doors: number,
  reveals: number,
): { stay: string; switch: string; combined: string } {
  const switchNumerator = cars * (doors - 1);
  const switchDenominator = doors * (doors - 1 - reveals);

  const stay = `P_{\\text{stay}} = \\frac{${cars}}{${doors}}`;
  const switchFormula = `P_{\\text{switch}} = \\frac{${switchNumerator}}{${switchDenominator}}`;
  const combined = `\\begin{aligned}
P_{\\text{stay}} &= \\frac{${cars}}{${doors}} \\\\[0.4em]
P_{\\text{switch}} &= \\frac{${cars}(${doors}-1)}{${doors}(${doors}-1-${reveals})}
\\end{aligned}`;

  return { stay, switch: switchFormula, combined };
}
