import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { SkipLink } from '../components/accessibility/LiveRegion';
import { HomePage } from './pages/HomePage';
import { PlayPage } from './pages/PlayPage';
import { SimulationPage } from './pages/SimulationPage';
import { LearnPage } from './pages/LearnPage';

import { detectRouterBasename } from './router-basename';

export function App() {
  return (
    <BrowserRouter basename={detectRouterBasename()}>
      <SkipLink />
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/play" element={<PlayPage />} />
          <Route path="/simulation" element={<SimulationPage />} />
          <Route path="/learn" element={<LearnPage />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
