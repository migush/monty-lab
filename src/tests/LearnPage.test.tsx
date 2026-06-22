import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { LearnPage } from '../app/pages/LearnPage';

describe('LearnPage', () => {
  it('renders theory sections and table of contents', () => {
    render(
      <MemoryRouter>
        <LearnPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /Theory & Probability/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Conditional probability' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Bayes' theorem/i })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Lesson contents' })).toBeInTheDocument();
  });

  it('hides formulas until toggled', async () => {
    const user = await import('@testing-library/user-event').then((m) => m.default.setup());
    render(
      <MemoryRouter>
        <LearnPage />
      </MemoryRouter>,
    );

    expect(screen.queryByText(/P\(A \| B\)/)).not.toBeInTheDocument();
    expect(document.querySelector('.katex')).toBeNull();

    const conditional = document.getElementById('conditional-probability');
    expect(conditional).toBeTruthy();
    const showButton = within(conditional!).getByRole('button', { name: 'Show formulas' });
    await user.click(showButton);

    expect(document.querySelector('.katex')).toBeTruthy();
  });
});
