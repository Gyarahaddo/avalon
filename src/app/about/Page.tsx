import Hero from "./hero/Hero";
import About from "./profile/About";
import Experience from "./experience/Experience";
import Certificate from "./certificates/Certificate";
import Project from "./projects/Project";

export default function AboutPage({ isDark }: { isDark: boolean }) {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Certificate isDark={isDark} />
      <Project />
    </>
  );
}
