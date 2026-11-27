import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { ProjectDossier } from './data/portfolioData';
import { DeskBackground } from './components/DeskBackground';
import { FlipbookStage } from './components/FlipbookStage';
import { ProjectModal } from './components/ProjectModal';

export function App() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectDossier | null>(
    null
  );

  return (
    <main className="relative min-h-screen bg-[#0C0E12]">
      <DeskBackground />

      {/* Minimal Top-Right Audio Toggle */}
      <button
        type="button"
        onClick={() => setSoundEnabled((prev) => !prev)}
        className="fixed top-4 right-4 z-50 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1B2028]/85 border border-[#E5C185]/30 text-[#E5C185] font-mono text-[10px] tracking-widest uppercase backdrop-blur-md hover:border-[#E5C185]/70 transition-colors"
        title={soundEnabled ? 'Mute paper sound effects' : 'Enable paper sound effects'}
      >
        {soundEnabled ? (
          <>
            <Volume2 className="w-3.5 h-3.5" />
            <span>SFX ON</span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5" />
            <span>SFX OFF</span>
          </>
        )}
      </button>

      <div className="relative z-10">
        <FlipbookStage
          soundEnabled={soundEnabled}
          onSelectProject={(project) => setSelectedProject(project)}
        />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}

export default App;
