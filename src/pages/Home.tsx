import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Experience from '../components/sections/Experience';
import Projects from '../components/sections/Projects';
import Certifications from '../components/sections/Certifications';
import GitHub from '../components/sections/GitHub';
import Services from '../components/sections/Services';
import Achievements from '../components/sections/Achievements';
import Testimonials from '../components/sections/Testimonials';
//import BlogSection from '../components/sections/BlogSection';
import Contact from '../components/sections/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <GitHub />
      <Services />
      <Achievements />
      <Testimonials />
      
      <Contact />
    </main>
  );
}
