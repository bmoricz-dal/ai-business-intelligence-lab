import Link from "next/link";
import copy from "./review-copy.json";
import "./publication.css";

type Locale = "en" | "hu";
type Language = { locale: Locale };
const report = "/reports/SME_Report_02_AI_Adoption_and_System_Integration_by_Size.pdf";
const lab = "/adoption-pathways/construction-tender-lab#tender-lab";
const slug = "/news/ai-use-2026";
const translate = (locale: Locale) => (en: string, hu: string) => locale === "hu" ? hu : en;
const home = (locale: Locale) => locale === "hu" ? "/hu" : "/";

function Navigation({locale, reader, foot = false}: Language & {reader: boolean; foot?: boolean}) {
  const t = translate(locale);
  const links = [
    ["", t("News","Hírek")], ["/research",t("Research","Kutatás")],
    ["/market-intelligence",t("Pricing & Competition","Árak és verseny")],
    ["/labs",t("Labs","Labor")], ["/prompt-studio",t("Prompt Studio","Promptműhely")],
    ["/news",t("Archive","Archívum (EN)")], ["/about",t("About","Rólunk")], ["/contact",t("Contact","Kapcsolat")]
  ];
  return <nav aria-label={foot ? t("Footer","Lábléc") : t("Main navigation","Főmenü")}>
    {links.map(([path,label]) => <a key={path} aria-current={!path && !reader ? "page" : undefined}
      href={!path ? home(locale) : locale==="hu" && path!=="/news" ? "/hu"+path : path}>{label}</a>)}
  </nav>;
}

function Masthead({locale,reader,day}: Language & {reader:boolean;day?:string}) {
  const t = translate(locale);
  const nav = <Navigation locale={locale} reader={reader}/>;
  return <header className="wrap">
    <div className="mast">
      <details><summary>☰  {t("Menu","Menü")}</summary>{nav}</details>
      <div className="date"><b>{t("Business intelligence","Üzleti elemzések")}</b>
        <time dateTime={day||"2026-12-30"}>{day?new Date(day+"T12:00:00Z").toLocaleDateString(locale==="hu"?"hu-HU":"en-GB",{dateStyle:"full",timeZone:"UTC"}):t("Wednesday, 30 December 2026","2026. december 30., szerda")}</time></div>
      <a className="dalWord" href={home(locale)}>DAL</a>
      <div className="languages"><b>{t("Analysis","Elemzés")}</b>
        {(["en","hu"] as const).map(lang => <a key={lang} lang={lang} hrefLang={lang}
          href={(reader ? (lang==="hu"?"/hu":"")+(day?"/brief/"+day:slug) : home(lang))}
          aria-current={lang===locale?"page":undefined}>{lang.toUpperCase()}</a>)}</div>
    </div>{nav}
  </header>;
}

function Threshold({locale}: Language) {
  const t = translate(locale);
  return <figure className="threshold">
    <div className="minimum"><svg viewBox="0 0 142 110" aria-hidden="true">
      <defs><pattern id="stripes" width="142" height="4" patternUnits="userSpaceOnUse">
        <path stroke="currentColor" strokeWidth="2" d="M0 1H142"/></pattern>
        <clipPath id="ten"><path fillRule="evenodd" clipRule="evenodd" d="M4 23Q30 22 33 4H52V105H29V39H4Z M61 55Q61 2 101 2T141 55T101 108T61 55 M85 55Q85 92 101 92T117 55T101 18T85 55"/></clipPath></defs>
      <g clipPath="url(#ten)"><rect width="142" height="61" fill="currentColor"/><rect y="61" width="142" height="49" fill="url(#stripes)"/></g>
    </svg><div><b>{t("Survey minimum","Alsó létszámhatár")}</b><em><span className="sr">10 </span>{t("people","fő")}</em></div></div>
    <svg viewBox="0 0 350 49" aria-hidden="true">
      {Array.from({length:10},(_,i)=><rect key={i} x={1+i*34.7} y="4" width="28.5" height="36" fill={i<6?"currentColor":"none"} stroke="currentColor"/>)}
      <path d="M1 44V48H203V44 M349 0V46" stroke="currentColor" fill="none"/>
    </svg>
    <figcaption><strong data-check="excluded">{t("A six-person firm is outside the survey.","Egy hatfős cég kimarad a felmérésből.")}</strong>
      <p data-check="scope">{t("Only selected sectors are covered. Self-employed people count towards the minimum.","A felmérés csak bizonyos ágazatokra terjed ki. Az önfoglalkoztatók is beleszámítanak a létszámba.")}</p></figcaption>
  </figure>;
}

function Report({locale}: Language) {
  const t = translate(locale);
  return <section className="report"><b>{t("Research　 /　 Report 02","Kutatás　 /　 02. jelentés")}</b>
    <h3 data-check="report">{t("AI adoption and system integration","MI-használat és rendszerintegráció")}</h3>
    <p>{t("Among UK SMEs using AI, the share reporting at least one tool integrated with business systems ranged from 26.9% to 31.5% by size.","Az MI-t használó brit kkv-k körében méretkategóriától függően 26,9–31,5% kapcsolt legalább egy MI-eszközt a vállalati rendszereihez.")}</p>
    <small>{t("UK Business Data Survey 2026","Brit vállalati adatfelmérés, 2026")}</small>
    <a className="more" href={report}>{t("Report 02　·　PDF, 6 pages, EN","02. jelentés　·　PDF, 6 oldal, angol")}</a></section>;
}

function References({locale}: Language) {
  const t = translate(locale);
  return <ol className="refs">{[1,2,3].map(n=><li key={n}>
    <span>0{n}<i aria-hidden="true">{n<3?"✓":"−"}</i></span>
    {n<3?t("On file","Igazolva"):t("Missing","Hiányzik")}</li>)}</ol>;
}

function Practice({locale}: Language) {
  const t = translate(locale);
  return <div className="wrap practice">
    <h2>{t("Research & practice","Kutatás és gyakorlat")}</h2>
    <div className="features">
      <div className="jacket" aria-hidden="true"><div><strong>DAL <span>02</span></strong>AI adoption and integration
        <svg viewBox="0 0 160 60">{Array.from({length:14},(_,i)=><path key={i} d={`M0 ${3+i*4}H58Q99 ${i*4} 160 ${57-i*4}`} stroke="currentColor" fill="none"/>)}</svg></div></div>
      <Report locale={locale}/>
      <section className="peach"><b>{t("Labs　 /　 Fictional tender","Labor　 /　 Fiktív ajánlat")}</b>
        <h3 data-check="tender">{t("Three references required. Only two on file.","Három referencia kell, csak kettőt igazoltak.")}</h3>
        <References locale={locale}/><a className="more" href={lab}>{t("Open the tender lab (EN)","Ajánlati szimuláció (angolul)")}</a></section>
    </div>
    <div className="pair"><section><b>{t("Pricing & competition　 /　 UK","Árak és verseny　 /　 Egyesült Királyság")}</b>
      <h3>{t("A lower card rate, but £14.60 more per month","Alacsonyabb százalékos díj, havi 14,60 fonttal magasabb költség")}</h3>
      <p>{t("16 Dec 2026. One UK location. Illustrated monthly cost on £9,600 in domestic, in-person card sales, excluding tax and extras.","2026. december 16. Egy brit üzlet havi 9 600 GBP belföldi, személyes kártyás forgalmának példája, adó és egyéb díjak nélkül.")}</p>
      <table><thead><tr><th colSpan={2}>{t("Rate and fixed fee","Díjkulcs és fix díj")}</th><th>{t("Monthly total","Havi összköltség")}</th></tr></thead>
        <tbody><tr><th scope="row">A</th><td>{t("1.75%","1,75%")}</td><td>{t("£168.00","168,00 GBP")}</td></tr>
        <tr><th scope="row">B</th><td>{t("1.60% + £29","1,60% + 29 GBP")}</td><td>{t("£182.60","182,60 GBP")}</td></tr></tbody></table>
      <a className="more" href={locale==="hu"?"/hu/market-intelligence":"/market-intelligence"}>{t("Explore the dated example","A számítás részletei")}</a></section>
      <section><b>DAL Prompt Studio　 /　 {t("Written example","Promptműhely")}</b>
      <h3>{t("What should the reviewer check?","Mit kell ellenőrizni az ajánlatban?")}</h3>
      <em>{t("“Check the bid.”","„Az ajánlat ellenőrzése.”")}</em>
      <blockquote>{t("“Compare the fictional bid with clause 2.1. List each supported reference and flag missing evidence. Leave approval to the reviewer.”","„A fiktív ajánlatot a 2.1. ponttal kell összevetni. Külön listán szerepeljenek az igazolt referenciák és a hiányzó igazolások. A jóváhagyás az ellenőr feladata.”")}</blockquote>
      <small>{t("Static preview. No live AI or input.","Statikus példa. Nincs adatbevitel vagy élő MI.")}</small>
      <a className="more" href={locale==="hu"?"/hu/prompt-studio":"/prompt-studio"}>{t("View Prompt Studio","A DAL Prompt Studio bemutatója")}</a></section></div>
    <div className="archive"><h3>{t("News archive","Hírarchívum")}</h3><Link className="more" href="/news" prefetch={false}>{t("Browse by date (EN)","Korábbi hírek dátum szerint (angolul)")}</Link></div>
  </div>;
}

function Rates({locale}: Language) {
  const t = translate(locale);
  return <figure className="rates"><b>{t("AI use","MI-használat")}　 /　 2026</b>
    <h2>{t("Share of firms in scope","MI-t használó cégek aránya")}</h2>
    {[32.5,17.5].map((rate,i)=><div className="bar" key={rate}>
      <strong>{i?t("Hungary","Magyarország"):"EU"}</strong>
      <span>{rate.toLocaleString(locale==="hu"?"hu-HU":"en-GB")}%</span>
      <svg viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true">
        <rect width="100" height="4" fill="#b9c9c0"/><rect width={rate} height="4" fill="currentColor"/>
      </svg></div>)}
    <div className="axis" aria-hidden="true">{[0,25,50,75,100].map(n=><span key={n}>{n}%</span>)}</div>
    <figcaption><h3>{t("A gap of 15 percentage points","A különbség 15 százalékpont")}</h3>
      {t("Selected sectors. At least 10 people, including the self-employed.","Csak a vizsgált ágazatokban, legalább tíz fővel. Az önfoglalkoztatók is beleszámítanak.")}
      <small>Eurostat　 /　 isoc_e_aits　 /　 S1</small></figcaption>
  </figure>;
}

function Analysis({locale}: Language) {
  const t = translate(locale);
  const a = copy[locale];
  return <div className="wrap">
    <div className="story">
      <h2><span>01</span>{t("Survey scope","A felmérés köre")}</h2><p>{a.scope}</p>
      <aside><b>{t("Source","Forrás")}</b>
        <p>{t("Eurostat, 15 December 2026. Business ICT survey. Selected sectors only.","Eurostat, 2026. december 15. Vállalati IKT-felmérés. Csak a vizsgált ágazatok.")}</p>
        <a className="more" href="#sources">{t("See the sources","A források")}</a></aside>
      <h2><span>02</span>{t("DAL analysis","DAL-elemzés")}</h2><p>{a.analysis}</p>
    </div>
    <section className="peach case"><div><b>{a.caseTitle.split(" · ")[0]}　 /　 R-01　 /　 {t("Clause 2.1","2.1. pont")}</b>
      <h2>{a.caseTitle.split(" · ")[1]}</h2><p>{a.bid}</p></div><References locale={locale}/></section>
    <div className="story"><h2><span>03</span>{t("Outside the lab","A laboron kívül")}</h2>
      <section><h3>{t("A checklist test before buying AI","Próba ellenőrzőlistával a beszerzés előtt")}</h3>
        <p>{a.trial}</p><p>{a.limit}</p>
        <a className="action" href={lab}>{t("Open the fictional tender (EN)","Fiktív ajánlat megnyitása (angolul)")}</a>
        <small>{t("The lab illustrates R-01. The checklist comparison is a separate exercise.","A labor az R-01 példáját mutatja be. A két módszer összevetése külön feladat.")}</small></section></div>
    <div className="pair" id="sources"><section>
      <h2>{t("Sources & corrections","Források és helyesbítések")}</h2>
      <p>{t("Eurostat released the figures on 15 December 2026. Both sources use the same survey. S2 confirms the EU figure only.","Az Eurostat 2026. december 15-én közölte az adatokat. A két forrás ugyanarra a felmérésre épül. Az S2 csak az uniós értéket támasztja alá.")}</p>
      <a className="more" href={copy.sources[0]} rel="noreferrer">S1　{t("Eurostat release (EN)","Eurostat-közlemény (angolul)")}</a>
      <a className="more" href={copy.sources[1]} rel="noreferrer">S2　{t("Figure 1 (PDF, EN)","1. ábra (PDF, angolul)")}</a>
      <p><strong>{t("Sources last checked on 30 December 2026 at 18:26 UTC.","A források utolsó ellenőrzése 2026. december 30-án, 18:26-kor történt (UTC).")}</strong></p>
      <p>{t("Corrections will appear here with the date and the amended wording.","A helyesbítések itt jelennek meg a dátummal és a javított szöveggel.")}</p>
      <small>DAL-20261230-01　 /　 v2</small></section><Report locale={locale}/></div>
    <div className="archive"><a className="more" href={home(locale)}>{t("Back to news","Vissza a hírekhez")}</a></div>
  </div>;
}

export function Publication({locale,reader}: Language & {reader:boolean}) {
  const t = translate(locale);
  const a = copy[locale];
  const proof = "DAL Research & Intelligence";
  return <div className="publication" lang={locale}>
    <a className="skipLink" href="#main">{t("Skip to content","Ugrás a tartalomra")}</a>
    <Masthead locale={locale} reader={reader}/>
    <main id="main"><article data-edition="DAL-20261230-01" data-version="v2">
      <div className={reader?"reader":"lead"}><div className="wrap spread">
        <div><b>{t("Analysis　 /　 AI in business","Elemzés　 /　 Vállalati MI")}<span>{t("30 Dec 2026","2026. dec. 30.")}</span></b>
          <h1>{a.title}</h1><p>{a.intro}</p>
          {reader ? <div className="byline"><strong>DAL　 /　 {t("30 December 2026","2026. december 30.")}</strong>
            <small>{t("Prepared with AI assistance. Reviewed by DAL.","MI segítségével készült. A szöveget a DAL ellenőrizte.")}</small></div> :
            <div className="read"><a className="action" data-check="action" href={(locale==="hu"?"/hu":"")+slug}>{t("Read the analysis","A teljes elemzés")}</a>
              <span>Eurostat　 /　 {t("15 Dec 2026","2026. dec. 15.")}</span></div>}</div>
        {reader ? <Rates locale={locale}/> : <Threshold locale={locale}/>}
      </div></div>
      {reader && <Analysis locale={locale}/>}
    </article>{!reader && <Practice locale={locale}/>}</main>
    <footer><div className="wrap"><a className="dalWord" href={home(locale)}>DAL</a>
      <Navigation locale={locale} reader={reader} foot/>
      <div>{t("Enquiries closed","A kapcsolatfelvétel szünetel")}<span>DAL-20261230-01　·　{proof}</span></div>
    </div></footer>
  </div>;
}

export function DailyPage({article:a,locale,reader}:Language & {article:import("../db/news").Daily;reader:boolean}){
 const c=a[locale], t=translate(locale), prefix=locale==="hu"?"/hu":"";
 return <div className="publication" lang={locale}>
 <a className="skipLink" href="#main">{t("Skip to content","Ugrás a tartalomra")}</a>
 <Masthead locale={locale} reader={reader} day={a.date}/>
 <main id="main"><article data-daily={a.date}>
 <header className={reader?"reader":"lead"}><div className="wrap" style={{paddingBlock:"clamp(28px,5vw,70px)"}}>
 <b>{c.label}</b><h1 style={{maxWidth:"26ch"}}>{c.headline}</h1>
 <p style={{maxWidth:"66ch",fontSize:"clamp(19px,2vw,24px)",marginBottom:24}}>{c.lead}</p>
 {reader?<small>{t("DAL Research & Intelligence · AI-assisted","DAL Research & Intelligence · MI segítségével készült")}</small>:<a className="action" href={prefix+"/brief/"+a.date}>{t("Read the analysis","A teljes elemzés")}</a>}
 </div></header>
 {reader&&<div className="wrap">
 <div className="story"><h2>{t("What changed","Mi változott?")}</h2><section>{c.body.map((p,i)=><p key={i} style={{marginBottom:20}}>{p}</p>)}</section>
 <aside><b>{t("Limits","Korlátok")}</b><p>{c.limitations}</p></aside></div>
 <section className="peach" style={{padding:"5%"}}><h3>{t("What to do","Gyakorlati javaslat")}</h3><p style={{marginTop:16,maxWidth:"65ch",fontSize:20}}>{c.action}</p></section>
 <section id="sources" style={{paddingBlock:36}}><h2>{t("Sources","Források")}</h2>{a.sources.map(s=><a key={s.url} className="more" href={s.url} rel="noreferrer">{s.title}</a>)}</section></div>}
 </article>
 <div className="wrap"><a className="more" href={prefix+slug}>{copy[locale].title}</a></div>
 {!reader&&<Practice locale={locale}/>}</main><footer><div className="wrap"><a className="dalWord" href={home(locale)}>DAL</a><Navigation locale={locale} reader={reader} foot/></div></footer></div>
}
