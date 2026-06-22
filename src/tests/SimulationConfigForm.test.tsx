import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SimulationConfigForm } from '../components/controls/SimulationConfigForm';
import { classicConfig } from '../domain/config';

const defaultProps = {
  config: classicConfig,
  trials: 1000,
  seed: '',
  mode: 'compare',
  showAdvanced: false,
  onConfigChange: vi.fn(),
  onTrialsChange: vi.fn(),
  onSeedChange: vi.fn(),
  onModeChange: vi.fn(),
  onToggleAdvanced: vi.fn(),
  error: null,
};

describe('SimulationConfigForm', () => {
  it('shows theoretical probability preview for valid config', () => {
    render(<SimulationConfigForm {...defaultProps} />);
    expect(screen.getByText(/Theoretical: Stay ≈ 33\.3%, Switch ≈ 66\.7%/)).toBeInTheDocument();
  });

  it('applies trial preset when chip is clicked', async () => {
    const user = userEvent.setup();
    const onTrialsChange = vi.fn();
    render(<SimulationConfigForm {...defaultProps} onTrialsChange={onTrialsChange} />);

    await user.click(screen.getByRole('button', { name: '100 trials' }));
    expect(onTrialsChange).toHaveBeenCalledWith(100);
  });

  it('shows field error on host reveals when invalid', () => {
    render(
      <SimulationConfigForm
        {...defaultProps}
        showAdvanced
        config={{ ...classicConfig, revealCount: 2 }}
      />,
    );
    expect(screen.getByText(/host can reveal at most/i)).toBeInTheDocument();
  });

  it('hides seed until more options is opened', () => {
    render(<SimulationConfigForm {...defaultProps} />);
    expect(screen.queryByLabelText(/Random seed/i)).not.toBeInTheDocument();
  });
});
