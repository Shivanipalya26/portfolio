import Layout from "@/styles/template/layout";
import { ExternalLink, Github } from "lucide-react";
import { projects, type Project } from "@/config/projects";
import TagList from "../tagList";

const MAX_TAGS = 3;
const MAX_PROJECTS = 5;

const IconLink = ({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900/80 text-neutral-200 backdrop-blur transition hover:bg-neutral-800 hover:text-white md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-300"
  >
    {children}
  </a>
);

const ProjectCard = ({ project }: { project: Project }) => {
  const href = project.liveUrl || project.githubUrl;

  return (
    <article className="group">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 transition-colors group-hover:border-neutral-600">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title}`}
          className="block h-full w-full"
        >
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-neutral-900 to-neutral-800">
              <span className="px-4 text-center text-3xl font-semibold tracking-tight text-neutral-700 md:text-4xl">
                {project.title}
              </span>
            </div>
          )}
        </a>

        <div className="absolute right-3 top-3 flex gap-2">
          {project.githubUrl && (
            <IconLink
              href={project.githubUrl}
              label={`${project.title} on GitHub`}
            >
              <Github size={18} strokeWidth={1.7} />
            </IconLink>
          )}

          {project.liveUrl && (
            <IconLink
              href={project.liveUrl}
              label={`${project.title} live site`}
            >
              <ExternalLink size={18} strokeWidth={1.7} />
            </IconLink>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <h3 className="text-lg font-semibold tracking-tight text-neutral-100">
          {project.title}
        </h3>
        <TagList tags={project.technologies} max={MAX_TAGS} />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-neutral-400">
        {project.description}
      </p>
    </article>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="flex justify-center pt-12">
      <Layout>
        <h2 className="border-l-2 border-neutral-500 pl-3 text-xl font-semibold tracking-tight text-neutral-100">
          Things I've built
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {projects.slice(0, MAX_PROJECTS).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Layout>
    </section>
  );
};

export default Projects;
