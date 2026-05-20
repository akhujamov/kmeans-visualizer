import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import VisualizationCanvas from './components/VisualizationCanvas';
import ControlPanel from './components/ControlPanel';
import StepCard from './components/StepCard';
import LossChart from './components/LossChart';
import TheorySection from './components/TheorySection';
import { useKMeans } from './hooks/useKMeans';

const CANVAS_W = 800;
const CANVAS_H = 560;

export default function App() {
  const kmeans = useKMeans(CANVAS_W, CANVAS_H);

  useEffect(() => {
    kmeans.generatePoints();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen" style={{ background: '#050508' }}>
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div style={{ position: 'absolute', top: '-20%', left: '10%', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)' }} />
        <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)' }} />
        <div style={{ position: 'absolute', top: '40%', left: '50%', width: '800px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,211,238,0.03) 0%, transparent 70%)', transform: 'translateX(-50%)' }} />
      </div>

      <Header />

      <main className="relative max-w-screen-2xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center pt-2 pb-4"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-3">
            <span className="text-gradient">K-Means Clustering</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Интерактивная визуализация алгоритма кластеризации. Наблюдайте каждый шаг EM-алгоритма в реальном времени.
          </p>
        </motion.div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_280px] gap-4 xl:gap-5">
          {/* Controls */}
          <div className="order-2 lg:order-1">
            <ControlPanel
              k={kmeans.k}
              setK={kmeans.setK}
              numPoints={kmeans.numPoints}
              setNumPoints={kmeans.setNumPoints}
              speed={kmeans.speed}
              setSpeed={kmeans.setSpeed}
              showDistances={kmeans.showDistances}
              setShowDistances={kmeans.setShowDistances}
              phase={kmeans.phase}
              isRunning={kmeans.isRunning}
              generatePoints={kmeans.generatePoints}
              start={kmeans.start}
              pause={kmeans.pause}
              reset={kmeans.reset}
              stepForward={kmeans.stepForward}
              points={kmeans.points}
            />
          </div>

          {/* Canvas */}
          <div className="order-1 lg:order-2">
            <VisualizationCanvas
              points={kmeans.points}
              centroids={kmeans.centroids}
              prevCentroids={kmeans.prevCentroids}
              assignments={kmeans.assignments}
              phase={kmeans.phase}
              showDistances={kmeans.showDistances}
            />
          </div>

          {/* Info */}
          <div className="order-3 flex flex-col gap-4">
            <StepCard
              phase={kmeans.phase}
              iteration={kmeans.iteration}
              sseHistory={kmeans.sseHistory}
              assignments={kmeans.assignments}
              k={kmeans.k}
            />
            <LossChart sseHistory={kmeans.sseHistory} />
          </div>
        </div>

        {/* Theory */}
        <TheorySection />

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center py-6 border-t border-white/5"
        >
          <p className="text-xs text-slate-600">
            K-Means Visualizer — Interactive ML Platform &bull; Built with React + Framer Motion + Tailwind CSS
          </p>
        </motion.footer>
      </main>
    </div>
  );
}
