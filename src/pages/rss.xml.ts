import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { articleUrl, getArticles } from "../components/articles";
import { DESCRIPTION } from "../components/schema";

export const GET: APIRoute = async ({ site }) =>
  rss({
    title: "Victor Catalina",
    description: DESCRIPTION,
    site: site!,
    items: (await getArticles()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: articleUrl(id),
    })),
  });
