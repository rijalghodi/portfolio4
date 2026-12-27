import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectPreviewCarousel } from "@/components/elements/project-preview-carousel";
import { badgeVariants } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IconGithub } from "@/components/ui/icon-github";
import { parseOutline } from "@/components/ui/portable-text-renderer/outline";
import { PortableTextRenderer } from "@/components/ui/portable-text-renderer/portable-text-renderer";
import { TableOfContents } from "@/components/ui/portable-text-renderer/table-of-contents";
import { Reveal } from "@/components/ui/reveal";
import { Spotlight } from "@/components/ui/spotlight-new";
import { BRAND, metadata as brandMetadata } from "@/lib/brand";
import { env } from "@/lib/env";
import { renderDiagramBlocks } from "@/lib/mermaid";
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

  const content = await renderDiagramBlocks(project.content);
  const hasOutline = (parseOutline(content)?.length ?? 0) > 1;

  return (
    <>
      <div className="relative max-w-screen-lg mx-auto pt-2">
        <div className="pointer-events-none absolute inset-0 z-0">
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
            {/* Title block and actions sit side by side from md up, stacked below it. */}
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
              <div className="flex min-w-0 flex-col gap-5 md:flex-1">
                <Reveal as="h1" className="text-3xl sm:text-4xl font-medium leading-tight">
                  {project?.name}
                </Reveal>
                <Reveal as="p" delay={80} className="text-muted-foreground">
                  {project?.description}
                </Reveal>
                <Reveal delay={160} className="space-y-4">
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
                delay={240}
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
            <Reveal delay={320} className="flex items-center w-full justify-center">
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
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-12">
            <div className="article max-w-screen-md">
              <PortableTextRenderer value={content} animated />
            </div>
            {hasOutline && (
              <aside className="hidden lg:block">
                <Reveal delay={160} className="sticky top-24">
                  <nav aria-labelledby="toc-title">
                    <p id="toc-title" className="mb-2 px-2 text-sm font-semibold">
                      On this page
                    </p>
                    <div className="max-h-[calc(100vh-10rem)] overflow-y-auto">
                      <TableOfContents content={content} />
                    </div>
                  </nav>
                </Reveal>
              </aside>
            )}
          </div>
        </article>
      </div>
    </>
  );
}
