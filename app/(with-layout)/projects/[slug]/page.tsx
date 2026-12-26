import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectPreviewCarousel } from "@/components/elements/project-preview-carousel";
import { badgeVariants } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IconGithub } from "@/components/ui/icon-github";
import { PortableTextRenderer } from "@/components/ui/portable-text-renderer/portable-text-renderer";
import { Reveal } from "@/components/ui/reveal";
import { Spotlight } from "@/components/ui/spotlight-new";
import { BRAND, metadata as brandMetadata } from "@/lib/brand";
import { env } from "@/lib/env";
import { getProjectBySlug } from "@/lib/sanity/sanity-utils";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

// export const revalidate = 7 * 24 * 60 * 60; // a week

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // read route params
  const slug = (await params).slug;

  // Fetch project data from the backend route
  const project = await getProjectBySlug(slug);

  return {
    ...brandMetadata,
    title: `${project?.name ?? "Project"} | ${BRAND.SITE_NAME}`,
    description: project?.description ?? BRAND.SITE_DESCRIPTION,
    openGraph: {
      ...brandMetadata.openGraph,
      url: `${env.NEXT_PUBLIC_SITE_URL}/projects/${slug}`,
      title: `${project?.name ?? "Project"} | ${BRAND.SITE_NAME}`,
      description: project?.description ?? BRAND.SITE_DESCRIPTION,
      images: [project?.cover_image_url ?? BRAND.OG_IMAGE_URL],
    },
    twitter: {
      ...brandMetadata.twitter,
      title: `${project?.name ?? "Project"} | ${BRAND.SITE_NAME}`,
      images: [project?.cover_image_url ?? BRAND.OG_IMAGE_URL],
      description: project?.description ?? BRAND.SITE_DESCRIPTION,
    },
  };
}

type ProjectProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectPage({ params }: ProjectProps) {
  const { slug } = await params;

  // Fetch project data from the backend route
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <div className="relative max-w-screen-lg mx-auto pt-2">
        <div className="absolute inset-0 z-0">
          <Spotlight />
        </div>
        <Button variant="ghost" size="default" radius="full" asChild>
          <Link href="/#projects">
            <ArrowLeft />
            Projects
          </Link>
        </Button>
        <article className="relative max-w-screen-lg w-full mx-auto pt-4 pb-12 flex flex-col gap-9">
          <header className="flex flex-col gap-5">
            {project?.icon_url && (
              <Reveal as="figure">
                <Image
                  src={project?.icon_url}
                  alt="Icon"
                  width={50}
                  height={50}
                  className="rounded-md h-10 w-auto overflow-clip object-fill"
                />
              </Reveal>
            )}
            {/* Title block and actions sit side by side from md up, stacked below it. */}
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
              <div className="flex min-w-0 flex-col gap-5 md:flex-1">
                <Reveal as="h1" className="text-3xl sm:text-4xl font-medium leading-tight">
                  {project?.name}
                </Reveal>
                <Reveal as="p" delay={50} className="text-muted-foreground">
                  {project?.description}
                </Reveal>
                <Reveal delay={100} className="space-y-4">
                  {project?.technologies && project?.technologies.length > 0 && (
                    <div className="flex gap-2 flex-wrap items-center">
                      {project?.technologies.map((tech) => (
                        <div key={tech.name} className={badgeVariants({ variant: "outline" })}>
                          {tech.icon_url && (
                            <Image
                              src={tech.icon_url}
                              width={18}
                              height={18}
                              alt="tech icon"
                              className="rounded-full overflow-clip object-fill"
                            />
                          )}
                          <span className="text-muted-foreground text-xs font-semibold">
                            {tech.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  {project?.role && (
                    <div className="text-sm font-semibold font-mono uppercase">{project.role}</div>
                  )}
                </Reveal>
              </div>
              <Reveal
                delay={150}
                className="flex shrink-0 items-center justify-center gap-2 md:justify-end"
              >
                {project?.demo_link && (
                  <Button asChild variant="default" className="rounded-full">
                    <Link href={project?.demo_link} target="_blank">
                      <ExternalLink size={16} />
                      See Demo
                    </Link>
                  </Button>
                )}
                {project?.source_link && (
                  <Button asChild variant="outline" className="rounded-full">
                    <Link href={project?.source_link} target="_blank">
                      <IconGithub className="size-4" />
                      Source Code
                    </Link>
                  </Button>
                )}
              </Reveal>
            </div>
          </header>
          {/* Gallery */}
          {project?.previews && (
            <Reveal delay={150} className="flex items-center w-full justify-center">
              <ProjectPreviewCarousel
                previews={project.previews
                  .filter(({ image_url }) => image_url)
                  .map((v) => ({
                    imageAlt: v.alt,
                    imageUrl: v.image_url,
                  }))}
              />
            </Reveal>
          )}
          <Reveal delay={200} className="article max-w-screen-md">
            <PortableTextRenderer value={project?.content} />
          </Reveal>
        </article>
      </div>
    </>
  );
}
