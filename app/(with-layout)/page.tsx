import { AboutSection } from "@/components/sections/about-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectSection } from "@/components/sections/project-section";
import { StatsSection } from "@/components/sections/stats-section";
import { TechSection } from "@/components/sections/tech-section";
import { Spotlight } from "@/components/ui/spotlight-new";
import { getExpereinces, getLatestPinnedAbout, getProjects } from "@/lib/sanity/sanity-utils";
import { IProject } from "@/types/project";

// export const revalidate = 7 * 24 * 60 * 60; // a week

export default async function Home() {
  const projects: IProject[] = await getProjects(0, 3);
  const about = await getLatestPinnedAbout();
  const experiences = await getExpereinces(1, 4);

  return (
    <>
      <noscript>
        <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 z-0">
          <Spotlight />
        </div>
        <HeroSection
          title={about?.hero_title}
          description={about?.hero_description}
          hasResume={!!about?.cv?.url}
        />
        <StatsSection stats={about?.stats} />
        <ProjectSection
          projects={projects.map((project) => ({
            name: project.name,
            previewImageUrl: project.preview_image_url ?? project.cover_image_url,
            previewImageAlt: project.preview_image_url
              ? project.preview_image_alt
              : project.cover_image_alt,
            description: project.description,
            slug: project.slug,
            role: project.role,
            technologies: project.technologies,
          }))}
        />
        <ExperienceSection
          maxAchievements={3}
          experiences={experiences?.map((ex) => ({
            company: ex.company,
            companyLink: ex.url,
            iconUrl: ex.icon_url,
            position: ex.position,
            category: ex.category,
            location: ex.location,
            startDate: ex.start_date,
            endDate: ex.end_date,
            shortDesc: ex.short_desc,
            description: ex.description,
            stillWorking: ex.still_working,
          }))}
        />
        <TechSection />
        <AboutSection cvUrl={about?.cv?.url} aboutShort={about?.about_short} />
      </div>
    </>
  );
}
