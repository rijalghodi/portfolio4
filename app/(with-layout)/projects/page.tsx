// import { projects } from '@/data/project';
import { ProjectCard } from "@/components/elements/project-card";
import { Reveal } from "@/components/ui/reveal";
import { getProjects } from "@/lib/sanity/sanity-utils";

// export const revalidate = 7 * 24 * 60 * 60; // a week

export default async function Project() {
  const projects = await getProjects();

  return (
    <>
      {/* <div className="fixed inset-0">
        <Spotlight />
      </div> */}
      {/* --- Articles */}
      <div className="z-0 bg-background pt-8 pb-16" id="projects">
        <div className="max-w-screen-lg w-full mx-auto">
          <div className="mb-8">
            <Reveal as="h1" className="text-4xl font-medium mb-4">
              Projects
            </Reveal>
            <Reveal as="p" delay={50} className="text-base sm:text-lg">
              Personal apps, client-requested apps, and artificial intelligence applications.
            </Reveal>
          </div>
          <Reveal as="ul" delay={100} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <li key={i} className="h-full">
                <ProjectCard
                  name={project.name}
                  description={project.description}
                  slug={project.slug}
                  iconUrl={project.icon_url}
                  previewImageUrl={project.preview_image_url ?? project.cover_image_url}
                  previewImageAlt={
                    project.preview_image_url ? project.preview_image_alt : project.cover_image_alt
                  }
                  role={project.role}
                  titleTag="h2"
                  technologies={project.technologies}
                />
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </>
  );
}
