import Header from './components/Header.jsx';
import useActiveSection from './hooks/useActiveSection.js';
import Projects from './sections/Projects.jsx';
import Home from './sections/Home.jsx';
import About from './sections/About.jsx';
import Contact from './sections/Contact.jsx';
import HistoryDetail from './pages/HistoryDetail.jsx';
import HajjanDetail from './pages/HajjanDetail.jsx';
import ShiftDetail from './pages/ShiftDetail.jsx';

const sectionIds = ['home', 'about', 'project', 'contact'];

function PortfolioHome() {
  const activeSection = useActiveSection(sectionIds);

  return (
    <>
      <Header activeSection={activeSection} />

      <main className="site-main" id="main-content">
        <Home />
        <About />
        <Projects />
        <Contact />
      </main>

      <footer className="footer">
        <div className="footer__inner">© 2026 KIM TAE RI</div>
      </footer>
    </>
  );
}

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const project = params.get('project');

  if (project === 'history') {
    return <HistoryDetail />;
  }

  if (project === 'hajjan') {
    return <HajjanDetail />;
  }

  if (project === 'shift') {
  return <ShiftDetail />;
}
  return <PortfolioHome />;
}