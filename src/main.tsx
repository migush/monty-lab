import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import { usePreferencesStore } from './state/preferences-store';
import 'katex/dist/katex.min.css';
import './styles/global.css';
import './styles/katex-theme.css';

function Root() {
  const hydrate = usePreferencesStore((s) => s.hydrate);
  const theme = usePreferencesStore((s) => s.theme);
  const reducedMotion = usePreferencesStore((s) => s.reducedMotion);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    const resolved =
      theme === 'system'
        ? window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
        : theme;
    document.documentElement.dataset.theme = resolved;
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = reducedMotion ? 'true' : 'false';
  }, [reducedMotion]);

  return <App />;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
