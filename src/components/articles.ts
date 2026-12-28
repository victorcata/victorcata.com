import { getCollection } from "astro:content";

/** Published articles, newest first. Includes drafts in development. */
export async function getArticles() {
  const articles = await getCollection(
    "articles",
    ({ data }) => import.meta.env.DEV || !data.draft,
  );
  return articles.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  });

export const articleUrl = (id: string) => `/articles/${id}/`;

/** Estimate prose only. Readers set their own pace for interactive demos. */
export function readingMinutes(body = "") {
  const text = body
    .replace(/^(?:import|export)\s+.*$/gm, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  const words = text.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu);
  return Math.max(1, Math.ceil((words?.length ?? 0) / 200));
}
