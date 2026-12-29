import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LoadingScreen from './components/layout/LoadingScreen';
import ScrollProgress from './components/layout/ScrollProgress';
import CustomCursor from './components/layout/CustomCursor';
import BackToTop from './components/layout/BackToTop';
import FloatingSocials from './components/layout/FloatingSocials';
import ParticleBackground from './components/effects/ParticleBackground';
import MouseGlow from './components/effects/MouseGlow';

const Home = lazy(() => import('./pages/Home'));

export default function App() {
  return (
    <Router>
      <LoadingScreen />
      <div className="relative min-h-screen bg-[#0a0a0f]">
        <ScrollProgress />
        <CustomCursor />
        <ParticleBackground />
        <MouseGlow />
        <FloatingSocials />
        <Navbar />

        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </Suspense>

        <Footer />
        <BackToTop />
      </div>
    </Router>
  );
}
