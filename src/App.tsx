import { useEffect } from 'react';
import { LangProvider } from './i18n';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Statement } from './components/Statement';
import { Closing, Courses, Education, Experience, InvoiceFast, Projects, References } from './components/Sections';

const B = import.meta.env.BASE_URL;
/* the kit's behaviour (the nav's panel and phone sheet, hover and press, the diagram) binds to the DOM
   React has drawn, so it loads once after the first render */
const KIT = ['kit/system.js', 'kit/motion/motion.js', 'kit/layout/layout.js', 'kit/diagrams/mount.js'];

function useKit() {
  useEffect(() => {
    const w = window as unknown as { __kit?: boolean };
    if (w.__kit) return;
    w.__kit = true;
    for (const src of KIT) {
      const s = document.createElement('script');
      s.type = 'module';
      s.src = `${B}${src}`;
      document.body.appendChild(s);
    }
  }, []);
}

export default function App() {
  useKit();
  return (
    <LangProvider>
      <Nav />
      <main id="top">
        <Hero />
        <Statement />
        <Experience />
        <Projects />
        <InvoiceFast />
        <References />
        <Education />
        <Courses />
      </main>
      <Closing />
    </LangProvider>
  );
}
