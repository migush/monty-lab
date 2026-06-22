import type { SimulationResult } from '../domain/config';

function downloadBlob(filename: string, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function exportSimulationJson(result: SimulationResult): void {
  const json = JSON.stringify(result, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  downloadBlob('monty-lab-simulation.json', blob);
}

export function exportSimulationCsv(result: SimulationResult): void {
  const headers = ['strategy', 'wins', 'losses', 'empirical_win_rate', 'theoretical_stay', 'theoretical_switch'];
  const rows = result.strategyResults.map((s) => [
    s.strategy,
    s.wins,
    s.losses,
    s.empiricalWinProbability.toFixed(6),
    result.theoreticalStayProbability.toFixed(6),
    result.theoreticalSwitchProbability.toFixed(6),
  ]);

  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  downloadBlob('monty-lab-simulation.csv', blob);
}

export function buildCsvContent(result: SimulationResult): string {
  const headers = ['strategy', 'wins', 'losses', 'empirical_win_rate'];
  const rows = result.strategyResults.map((s) => [
    s.strategy,
    s.wins,
    s.losses,
    s.empiricalWinProbability.toFixed(6),
  ]);
  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
}
