import React from 'react';
import { useRouter } from './context/RouterContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
// import UnifiedChatbot from './components/UnifiedChatbot'; // REMOVED

// Immersive Components
import ParticleBackground from './components/canvas/ParticleBackground';
import Spotlight from './components/ui/Spotlight';

// Import Pages
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Publications from './pages/Publications';
import Resume from './pages/Resume';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  const { route } = useRouter();

  let Page = Home;
  if (route.startsWith('/projects/')) {
    Page = ProjectDetail;
  } else if (route === '/projects') {
    Page = Projects;
  } else if (route === '/publications') {
    Page = Publications;
  } else if (route === '/resume') {
    Page = Resume;
  } else if (route === '/contact') {
    Page = Contact;
  } else if (route !== '/') {
    Page = NotFound;
  }

  return (
    <div className="min-h-screen text-gray-900 dark:text-white font-sans relative selection:bg-blue-500 selection:text-white">
      
      {/* LAYER 1: 3D Background */}
      <ParticleBackground />
      
      {/* LAYER 2: Spotlight (Dark mode only) */}
      <div className="hidden dark:block">
        <Spotlight />
      </div>

      {/* LAYER 3: Main Page Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Page />
        </main>
        <Footer />
      </div>
      
      {/* LAYER 4: Chatbot - REMOVED */}
      {/* <UnifiedChatbot /> */}
    </div>
  );
}