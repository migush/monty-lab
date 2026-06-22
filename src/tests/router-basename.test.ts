import { describe, expect, it } from 'vitest';
import { getRouterBasename } from '../app/router-basename';

describe('getRouterBasename', () => {
  it('uses /monty-lab on GitHub project pages', () => {
    expect(getRouterBasename('migush.github.io', '/monty-lab/')).toBe('/monty-lab');
    expect(getRouterBasename('migush.github.io', '/monty-lab/play')).toBe('/monty-lab');
  });

  it('uses no basename on custom domain or local dev', () => {
    expect(getRouterBasename('monty-lab.example.com', '/')).toBe('');
    expect(getRouterBasename('monty-lab.example.com', '/play')).toBe('');
    expect(getRouterBasename('localhost', '/')).toBe('');
  });
});
