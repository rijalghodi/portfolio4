"use client";
import { IconArrowRight } from "@tabler/icons-react";
import { motion } from "motion/react";
import Link from "next/link";

import { reveal } from "@/components/ui/reveal";
import { IArticle } from "@/types/article";

import { ArticleItem } from "../elements/article-item";
import { Button } from "../ui/button";
import { StarHeading } from "./star-heading";
export function ArticleSection({ articles }: { articles: IArticle[] }) {
  return (
    <section className="z-0 py-24" id="articles">
      <div className="max-w-screen-lg w-full mx-auto space-y-8">
        <motion.div {...reveal()}>
          <StarHeading
            title="Blog Articles"
            description="In a mean time, I write articles about my experiences and learnings."
            className="mb-8"
          />
        </motion.div>

        <ul>
          {articles?.map((article, i) => (
            <motion.li {...reveal(i * 50)} key={i} className="border-b border-border">
              <ArticleItem
                title={article.title}
                url={`/articles/${article.slug}`}
                date={article.date}
                description={article.description}
                coverImageUrl={article.cover_image_url}
                coverImageAlt={article.cover_image_alt}
                titleTag="h3"
              />
            </motion.li>
          ))}
        </ul>
        <motion.div {...reveal()} className="flex justify-center mt-8">
          <Button variant="outline" radius="full" asChild>
            <Link href="/articles">
              All Articles <IconArrowRight />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
