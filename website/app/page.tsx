import { Publication, DailyPage } from "./publication";
import copy from "./review-copy.json";

export const dynamic = "force-dynamic";
import {dailyFeed} from "./../db/news";
export async function generateMetadata(){const [a]=await dailyFeed(); const c=a?.en;return {
  title: (c?.headline ?? copy.en.title) + " | DAL Research & Intelligence",
  description: c?.lead ?? copy.en.intro,
  robots: { index: true, follow: true },
}}

export default async function Page() {
  const [a]=await dailyFeed(); if(a)return <DailyPage locale="en" article={a} reader={false}/>;
  return <Publication locale="en" reader={false} />;
}
