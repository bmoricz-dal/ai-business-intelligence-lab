import { Publication, DailyPage } from "../publication";
import copy from "../review-copy.json";

export const dynamic = "force-dynamic";
import {dailyFeed} from "../../db/news";
export async function generateMetadata(){const [a]=await dailyFeed(); const c=a?.hu;return {
  title: (c?.headline ?? copy.hu.title) + " | DAL Research & Intelligence",
  description: c?.lead ?? copy.hu.intro,
  robots: { index: true, follow: true },
}}

export default async function Page() {
  const [a]=await dailyFeed(); if(a)return <DailyPage locale="hu" article={a} reader={false}/>;
  return <Publication locale="hu" reader={false} />;
}
