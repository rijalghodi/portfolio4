import { createImageUrlBuilder, type SanityClientLike } from "@sanity/image-url";
import { createClient, FilteredResponseQueryOptions, groq } from "next-sanity";

import { IAbout } from "@/types/about";
import { IArticle } from "@/types/article";
import { IExperience } from "@/types/experience";
import { IProject } from "@/types/project";

import { clientConfig } from "./client-config";

const builder = createImageUrlBuilder(clientConfig as SanityClientLike);

export function urlFor(source: any) {
  return builder.image(source);
}

export async function getProjects(start?: number, pageSize?: number): Promise<IProject[]> {
  const startIndex = start ?? 0;
  const size = pageSize ?? 100;
  const endIndex = startIndex + size;

  return await createClient(clientConfig).fetch(
    groq`*[_type == "project"] | order(coalesce(sort_order, 9999) asc, pinned desc, date desc) [${startIndex}...${endIndex}] {
        _id,
        _createdAt,
        name,
        "slug": slug.current,
        description,
        "icon_url": icon.asset->url,
        "cover_image_url": cover_image.asset->url,
        "cover_image_alt": cover_image.alt,
        "preview_image_url": previews[defined(asset)][0].asset->url,
        "preview_image_alt": previews[defined(asset)][0].alt,
         technologies[]->{
          _id,
          name,
          "icon_url": icon.asset->url,
        },
        role,
        date,
        demo_link,
        source_link,
      }`,
  );
}

export async function getProjectBySlug(slug: string): Promise<IProject | null> {
  return await createClient(clientConfig).fetch(
    groq`*[_type == "project" && slug.current == $slug][0]{
        _id,
        _createdAt,
        name,
        "slug": slug.current,
        description,
        "icon_url": icon.asset->url,
        "cover_image_url": cover_image.asset->url,
        "cover_image_alt": cover_image.alt,
        technologies[]->{
          _id,
          name,
          "icon_url": icon.asset->url,
          link,
        },
        previews[] {
          "image_url": asset -> url,
          alt
        },
        role,
        date,
        demo_link,
        source_link,
        content[]{
          ...,
          _type == "code" => {
              language,
              code,
              filename,
              highlightedLines
          }
        }
      }`,
    { slug },
  );
}

export async function getArticles(start?: number, pageSize?: number): Promise<IArticle[]> {
  const startIndex = start ?? 0;
  const size = pageSize ?? 20;
  const endIndex = startIndex + size;

  return await createClient(clientConfig).fetch(
    groq`*[_type == "article"] | order(pinned desc, date desc) [${startIndex}...${endIndex}] {
      _id,
      _createdAt,
      title,
      "slug": slug.current,
      description,
      "cover_image_url": cover_image.asset->url,
      "cover_image_alt": cover_image.alt,
      tags[],
      date,
    }`,
  );
}

export async function getArticleBySlug(
  slug: string,
  options?: FilteredResponseQueryOptions,
): Promise<IArticle> {
  return await createClient(clientConfig).fetch(
    groq`*[_type == "article" && slug.current == $slug][0]{
        _id,
        _createdAt,
        title,
        "slug": slug.current,
        description,
        "cover_image_url": cover_image.asset->url,
        "cover_image_alt": cover_image.alt,
        tags[],
        date,
        toc,
        content[]{
          ...,
          _type == "code" => {
              language,
              code,
              filename,
              highlightedLines
          }
      }
      }`,
    { slug },
    { ...options },
  );
}

export const getLatestPinnedAbout = async (): Promise<IAbout> => {
  const query = groq`
    *[_type == "about"] | order(pinned desc, date desc) [0] {
      _createdAt,
      pinned,
      date,
      "hero_title": heroTitle,
      "hero_description": heroDescription,
      "about_short": aboutShort,
      stats,
      capabilities[] {
        title,
        proof,
        tools,
        context,
        "project": project->{ name, "slug": slug.current }
      },
      "cv": {
        "url": cv.asset->url,
        "size": cv.asset->size,
        "mimeType": cv.asset->mimeType
      },
      content[] {
        ...,
        _type == "code" => {
          language,
          code,
          filename,
          highlightedLines
        }
      }
    }
  `;

  // Fetch the data using the Sanity client
  return createClient(clientConfig).fetch(query);
};

export async function getExpereinces(page?: number, limit?: number): Promise<IExperience[]> {
  const start = ((page ?? 1) - 1) * (limit ?? 100); // Calculate the start index for pagination

  return await createClient(clientConfig).fetch(
    groq`*[_type == "experience"] | order(coalesce(pinned, false) desc, start_date desc) [${start}...${start + (limit ?? 100)}] {
      _id,
      _createdAt,
      "icon_url": icon.asset->url,
      position,
      company,
      location,
      url,
      still_working,
      start_date,
      end_date,
      category,
      pinned,
      short_desc,
      description,
    }`,
  );
}
