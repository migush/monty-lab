import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SimulationVisualizationPanel } from '../components/charts/SimulationVisualizationPanel';
import { runSimulation } from '../domain/simulation';
import { classicConfig } from '../domain/config';

const result = runSimulation({
  config: classicConfig,
  trials: 200,
  strategies: ['always-stay', 'always-switch'],
  seed: 'panel-test',
});

describe('SimulationVisualizationPanel', () => {
  it('renders default bars visualisation', () => {
    render(
      <SimulationVisualizationPanel
        result={result}
        visualization="bars"
        onVisualizationChange={vi.fn()}
      />,
    );
    expect(screen.getByLabelText(/Stay versus switch comparison/i)).toBeInTheDocument();
  });

  it('switches to donut chart when selected', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <SimulationVisualizationPanel
        result={result}
        visualization="bars"
        onVisualizationChange={onChange}
      />,
    );

    await user.click(screen.getByRole('radio', { name: /Win\/loss rings/i }));
    expect(onChange).toHaveBeenCalledWith('donut');
  });

  it('renders convergence chart when selected', () => {
    render(
      <SimulationVisualizationPanel
        result={result}
        visualization="convergence"
        onVisualizationChange={vi.fn()}
      />,
    );
    expect(screen.getByText(/Convergence over trials/i)).toBeInTheDocument();
  });
});
