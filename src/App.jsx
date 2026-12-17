import { useState } from 'react';
import NetflixPreloader from './components/NetflixPreloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import CredentialsAndAchievements from './components/CredentialsAndAchievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import { generateResumePdf } from './utils/generateResumePdf';

function App() {
  const [loading, setLoading] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="bg-[#050505] min-h-screen text-slate-100 relative selection:bg-blue-600 selection:text-white">
      {loading && <NetflixPreloader onComplete={() => setLoading(false)} />}

      <CustomCursor />
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <Hero
          onDownloadResume={generateResumePdf}
          onPreviewResume={() => setResumeOpen(true)}
        />
        <About />
        <Expertise />
        <Skills />
        <Projects />
        <Education />
        <CredentialsAndAchievements />
        <Contact />
      </main>

      <Footer onOpenResume={() => setResumeOpen(true)} />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onDownloadPdf={generateResumePdf}
      />
    </div>
  );
}

export default App;
