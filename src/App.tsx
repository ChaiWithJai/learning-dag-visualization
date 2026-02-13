import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars } from '@react-three/drei';
import { LearningSpiral } from './components/LearningSpiral';
import { Learning2D } from './components/Learning2D';
import { Lineage } from './components/Lineage';
import { Legend } from './components/Legend';
import './App.css';

type ViewMode = 'lineage' | 'recipes' | 'practice';

const VIEW_DESCRIPTIONS: Record<ViewMode, string> = {
  lineage: 'Intellectual Genealogy: Thinkers, Ideas & Their Influence Across Decades',
  recipes: 'Historical Recipes: How Each Era Mixed Gagné, Bloom & Kirkpatrick',
  practice: 'Your Practice: Where You Focus in Gagné × Bloom × Kirkpatrick Space'
};

function App() {
  const [mode, setMode] = useState<ViewMode>('lineage');

  return (
    <div className="app">
      <div className="canvas-container">
        {mode === 'practice' ? (
          <Canvas shadows>
            <PerspectiveCamera makeDefault position={[8, 6, 15]} fov={50} />
            <ambientLight intensity={0.4} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight position={[-10, 10, -10]} intensity={0.5} color="#8b5cf6" />
            <spotLight position={[0, 20, 0]} angle={0.5} penumbra={1} intensity={0.5} castShadow />
            <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
            <color attach="background" args={['#0a0a0f']} />
            <LearningSpiral />
            <OrbitControls enablePan enableZoom enableRotate minDistance={5} maxDistance={50} target={[0, 3, 5]} />
          </Canvas>
        ) : mode === 'recipes' ? (
          <Learning2D xAxis="decade" yAxis="gagne" />
        ) : (
          <Lineage />
        )}
      </div>

      <Legend mode={mode} />

      <div className="title-bar">
        <h1>The Shape of Learning</h1>
        <p>{VIEW_DESCRIPTIONS[mode]}</p>
      </div>

      {/* Mode Toggle */}
      <div className="mode-toggle three-way">
        <button
          className={mode === 'lineage' ? 'active' : ''}
          onClick={() => setMode('lineage')}
        >
          Lineage
        </button>
        <button
          className={mode === 'recipes' ? 'active' : ''}
          onClick={() => setMode('recipes')}
        >
          Recipes
        </button>
        <button
          className={mode === 'practice' ? 'active' : ''}
          onClick={() => setMode('practice')}
        >
          Practice (3D)
        </button>
      </div>
    </div>
  );
}

export default App;
