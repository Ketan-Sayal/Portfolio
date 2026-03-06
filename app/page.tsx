import HeroSection from "@/components/ui/HeroSection";
import Card from "@/components/ui/Card";
import { projects } from "@/lib/constants";
import { IProject } from "@/types";
import TechnicalToolbelt from "@/components/ui/TechnicalToolbelt";
import LinkedinCTA from "@/components/ui/LinkdinCTA";
  
export default function Home() {
  return (
    <div className="px-3 flex flex-col gap-10">
      <HeroSection/>
      <hr />
      <main id="projects" className="px-6 md:px-10 flex flex-col gap-4">
        <h1 className="text-2xl md:text-3xl font-bold">Featured Projects</h1>
        <p className="text-sm md:text-md text-justify">A curated collection of digital products focused on scalability, performance, and exceptional user experience. Each project reflects my approach to building modern web applications using clean architecture, efficient data handling, and responsive design to ensure reliability and seamless interaction across devices.</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10 sm:gap-20 xl:gap-2">
              {projects && projects.length>0 && projects.map((project:IProject)=>(
                <Card key={project.title} 
                title={project.title} 
                description={project.description} 
                image={project.image}
                githubLink={project?.githubLink}
                clientGithub={project?.clientGithub}
                serverGithub={project?.serverGithub}
                liveLink={project.liveLink}
                tags={project.tags}
                />
              ))}
        </div>
      </main>
      <hr />
      <TechnicalToolbelt/>
      <hr />
      <LinkedinCTA/>
    </div>
  );
}
