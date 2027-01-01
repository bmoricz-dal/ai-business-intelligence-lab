import "./desk.css";

export const paths = ["/","/news/ai-use-2026","/research","/labs","/market-intelligence","/prompt-studio","/about","/contact"];
const names = [
 ["News","Read the brief","Research","Labs","Pricing & Competition","Prompt Studio","About","Contact"],
 ["Hírek","A cikk elolvasása","Kutatás","Labor","Árak és verseny","Promptműhely","Rólunk","Kapcsolat"]
];
export function Desk({page,hu=false,overview=false}:{page:number;hu?:boolean;overview?:boolean}) {
 const words=names[Number(hu)];
 const t=(en:string,h:string)=>hu?h:en;
 const url=(i:number,h=hu)=>h?"/hu"+(i?paths[i]:""):paths[i];
 const link=(i:number)=><a key={i} href={url(i)} aria-current={page===i?"page":undefined}>{words[i]}</a>;
 const Heading=overview?"h2":"h1";
 return <section className="desk" lang={hu?"hu":"en"}>
  <nav aria-label={t("Edition","Kiadás")}><strong><a href={url(0)}>DAL</a></strong>{[0,2,3,4,5,6,7].map(i=>link(i))}<a className="switch" hrefLang={hu?"en":"hu"} href={url(page,!hu)}>{hu?"EN":"HU"}</a></nav>
  <div className="folio">DAL Research &amp; Intelligence · {t("30 Dec 2026","2026. dec. 30.")} · 18:26 UTC · {t("EU / Hungary","EU / Magyarország")}</div>
  <div className="reading"><Heading>{words[page]}</Heading>
   {page===2&&<><h2>{t("Does using AI mean it is integrated?","Az MI használata már bevezetést is jelent?")}</h2><p>{t("Compare AI use with integration into existing systems by UK business size. The UK survey has its own definitions. Keep it separate from the EU series.","Hasonlítsd össze a használatot és a meglévő rendszerekbe való beépítést brit cégméret szerint. A brit felmérés eltérő fogalmakat használ. Az eredményeket külön kezeld az uniós adatoktól.")}</p><a href="/reports/SME_Report_02_AI_Adoption_and_System_Integration_by_Size.pdf">{t("Open report 02","A 2. jelentés megnyitása")} · UK 2026 · PDF (EN)</a><p><a href="/ai-in-business">{t("Full library","Teljes gyűjtemény")} (EN)</a></p></>}
   {page===3&&<><h2>{t("Check a tender reference","Referencia ellenőrzése")}</h2><p>{t("Synthetic · about two minutes. Choose Requirements, mark R-01 reviewed and open Evidence. Two examples cover only part of the requirement. Leave approval pending and reset the fictional case.","Szimuláció · kb. két perc. A Requirements lapon jelöld ellenőrzöttnek az R-01 forrását. Az Evidence lapon csak két referencia van meg. Ne hagyd jóvá. A Reset fictional case gombbal kezdd újra.")}</p><a href="/adoption-pathways/construction-tender-lab#tender-lab">{t("Open tender lab","Ajánlati szimuláció indítása")} (EN)</a><p><a href="/adoption-pathways/accounting-micro-case-study">{t("Fictional accounting cycle","Fiktív könyvelési példa")} (EN)</a></p></>}
   {page===4&&<><h2>{t("UK payment costs · static example","Brit kártyaelfogadási költségek · statikus példa")}</h2><p>{t("16 Dec 2026 · illustrative monthly UK card sales of £9,600, domestic in person. Excludes extras and tax. Current offers unverified. Dashboard offline.","2026. dec. 16. · havi 9 600 GBP brit belföldi, személyes kártyás forgalom. Adók és egyéb díjak nélkül. Szemléltető példa, az aktuális díjakat nem ellenőriztük. A műszerfal nem érhető el.")}</p><p>{t("A · £9,600 × 1.75% = £168","A · 9 600 × 1,75% = 168 GBP")}<br/>{t("B · £9,600 × 1.60% + £29 = £182.60","B · 9 600 × 1,60% + 29 = 182,60 GBP")}</p><strong>{t("B costs £14.60 more per month.","A B változat havi 14,60 GBP-vel drágább.")}</strong></>}
   {page===5&&<><b>{t("Written example · no live AI or input","Előre megírt példa · nincs adatbevitel vagy élő MI")}</b><p>{t("Original · Check the bid.","Eredeti · Nézd át az ajánlatot.")}</p><p>{t("Revision · Compare the fictional bid with clause 2.1. List each supported reference and flag missing evidence. Leave approval to the reviewer.","Pontosítva · Vesd össze a fiktív ajánlatot a 2.1. ponttal. Sorold fel az igazolt referenciákat, és jelezd, melyik igazolás hiányzik. A jóváhagyást bízd az ellenőrre.")}</p>{link(3)}</>}
   {page===6&&<><p id="background">{t("DAL examines how businesses use AI.","A DAL az MI üzleti felhasználását vizsgálja.")}</p><p id="purpose">{t("We connect research to practical business decisions.","Kutatási eredményekkel segítjük az üzleti döntéseket.")}</p><p id="values">{t("We separate findings from interpretation and link to sources.","Elkülönítjük az eredményeket az értelmezéstől, és megjelöljük a forrásokat.")} <a href="/methods">{t("Methods","Módszertan")} (EN)</a></p><div id="contact">{link(7)}</div></>}
   {page===7&&<p>{t("Enquiries are closed. No details are collected.","Az üzenetküldés szünetel, adatokat nem gyűjtünk.")}</p>}
  </div>
 </section>
}
