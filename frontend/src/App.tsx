import { useResumeBundle } from "./hooks/useResumeBundle";
import Preloader from "./components/Preloader";
import Reveal from "./components/Reveal";
import ScrollProgress from "./components/ScrollProgress";
import { DotRippleBg } from "./components/DotRippleBg";
import { OrbitRingsBg } from "./components/OrbitRingsBg";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Tools from "./components/Tools";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const { data } = useResumeBundle();
  return (
    <>
      <Preloader />
      {data && (
        <div className="site-shell relative min-h-screen">
          <DotRippleBg />
          <OrbitRingsBg />
          <ScrollProgress />
          <div className="relative z-10">
            <Nav />
            <Reveal afterPreloader>
              <Hero stats={data.stats} />
            </Reveal>
            <Reveal>
              <About />
            </Reveal>
            <Reveal>
              <Experience experience={data.experience} education={data.education} />
            </Reveal>
            <Reveal>
              <Projects projects={data.projects} />
            </Reveal>
            <Reveal>
              <Skills skills={data.skills} />
            </Reveal>
            <Reveal>
              <Tools />
            </Reveal>
            <Reveal>
              <Contact />
            </Reveal>
            <Reveal>
              <Footer />
            </Reveal>
          </div>
        </div>
      )}
    </>
  );
}
