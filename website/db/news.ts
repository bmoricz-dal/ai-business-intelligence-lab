import { AsyncLocalStorage } from "node:async_hooks";
import type { D1Database } from "@cloudflare/workers-types";
import type { Edition } from "../app/news/model";

const databaseContext = new AsyncLocalStorage<D1Database | undefined>();
export function withNewsDatabase<T>(database: D1Database | undefined, callback: () => T): T {
  return databaseContext.run(database, callback);
}
export async function publishedEditions(): Promise<{ available: boolean; editions: Edition[] }> {
  const db = databaseContext.getStore();
  if (!db) return { available: false, editions: [] };
  try {
    const result = await db.prepare("SELECT published_json FROM news_editions WHERE published_json IS NOT NULL ORDER BY edition_date DESC LIMIT 60").all<{ published_json: string }>();
    return { available: true, editions: result.results.map(row => JSON.parse(row.published_json) as Edition) };
  } catch {
    console.error(JSON.stringify({ event: "news_archive_unavailable" }));
    return { available: false, editions: [] };
  }
}
export async function publishedEdition(date: string): Promise<{ available: boolean; edition: Edition | null }> {
  const db = databaseContext.getStore();
  if (!db) return { available: false, edition: null };
  try {
    const row = await db.prepare("SELECT published_json FROM news_editions WHERE edition_date=? AND published_json IS NOT NULL").bind(date).first<{ published_json: string }>();
    return { available: true, edition: row ? JSON.parse(row.published_json) as Edition : null };
  } catch {
    console.error(JSON.stringify({ event: "news_edition_unavailable", date }));
    return { available: false, edition: null };
  }
}

type Copy = { headline:string; lead:string; label:string; body:string[]; action:string; limitations:string };
export type Daily = { date:string; en:Copy; hu:Copy; sources:{title:string;url:string}[] };
export async function dailyFeed(day?:string):Promise<Daily[]> {
  const db=databaseContext.getStore();
  if (!db) return [];
  try {
    const query=db.prepare("SELECT day, article FROM dal_daily WHERE published_at IS NOT NULL AND approved_at IS NOT NULL " +
      (day ? "AND day=? " : "") + "ORDER BY day DESC LIMIT 60");
    const rows=await (day?query.bind(day):query).all<{day:string;article:string}>();
    return rows.results.flatMap(row=>{
      try {
        const a:Daily=JSON.parse(row.article);
        const valid=(s:unknown)=>typeof s==="string" && s.trim().length>0;
        return a.date===row.day && /^\d{4}-\d{2}-\d{2}$/.test(a.date) &&
          [a.en,a.hu].every(c=>[c.headline,c.label,c.lead,c.action,c.limitations].every(valid)&&Array.isArray(c.body)&&c.body.length&&c.body.every(valid)) &&
          Array.isArray(a.sources)&&a.sources.length&&a.sources.every(s=>valid(s.title)&&new URL(s.url).protocol==="https:")?[a]:[];
      } catch {return []}
    });
  } catch {console.error("DAL daily feed unavailable");return []}
}
