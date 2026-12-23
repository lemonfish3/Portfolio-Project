import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/layout';
import Home from './pages/home';
import Projects from './pages/projects';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          {/* Short links to each area */}
          <Route path="games" element={<Navigate to="/projects?area=games" replace />} />
          <Route path="software" element={<Navigate to="/projects?area=software" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
