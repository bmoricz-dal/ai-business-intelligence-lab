import { notFound } from "next/navigation";
import { dailyFeed } from "../../../../db/news";
import { validDate } from "../../../news/model";
import { DailyPage } from "../../../publication";
export const dynamic="force-dynamic";
type Props={params:Promise<{day:string}>};
async function article({params}:Props){
 const {day}=await params;
 if(!validDate(day)) notFound();
 const [item]=await dailyFeed(day);
 if(!item||item.date!==day) notFound();
 return item;
}
export async function generateMetadata(props:Props){
 const c=(await article(props)).hu;
 return {title:c.headline+" | DAL Research & Intelligence",description:c.lead};
}
export default async function Page(props:Props){
 return <DailyPage article={await article(props)} locale="hu" reader/>;
}
