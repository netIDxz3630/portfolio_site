import { useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Repertoire from './components/Repertoire'
import Performances from './components/Performances'
import Engagements from './components/Engagements'
import Training from './components/Training'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import TweaksPanel from './components/TweaksPanel'

const App = () => {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('in');
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Repertoire />
        <Performances />
        <Engagements />
        <Training />
        <Gallery />
        <Contact />
      </main>
      <TweaksPanel />
    </>
  );
};

export default App
