import Image from "next/image";
import { Desk } from "../desk";
import { SiteHeader } from "../site-shell";
export const metadata = { title:"About | DAL", description:"DAL · About" };
export default function Page() { return <><SiteHeader active="About" /><main id="main"><Desk page={6} hu={false} /><section className="cityAerialStory" aria-labelledby="city-aerial-title">
          <Image
            alt="A bird's-eye view across central London, the Thames and the wider city."
            fill
            sizes="100vw"
            src="/london-city-aerial-cc-by.jpg"
            unoptimized
          />
          <div className="cityAerialRoutes" aria-hidden="true"><i /><i /><i /><b /><b /><b /></div>
          <div className="cityAerialCopy">
            <span>UK BUSINESS LANDSCAPE</span>
            <h2 id="city-aerial-title">Business size and sector shape the comparison.</h2>
            <p>DAL keeps the national signal in view, then moves closer—to business size, sector, workflow and the decisions an individual SME can actually control.</p>
          </div>
          <a className="cityAerialCredit" href="https://commons.wikimedia.org/wiki/File:Aerial_view_of_London_city.jpg" rel="noreferrer" target="_blank">London aerial: GillyBerlin / CC BY 2.0</a>
        </section>

        </main></> }
