import About from "@/components/about";
import Experience from "@/components/experience";
import HomeSection from "@/components/home";
import Projects from "@/components/projects";

export default function Home() {
  return (
    <>
      <HomeSection />
      <Experience />
      <Projects />
      <About />
    </>
  );
}
