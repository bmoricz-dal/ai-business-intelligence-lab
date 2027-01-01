import { Desk } from "../desk";
export const metadata = { title:"Research | DAL", description:"UK SME research, sector studies and adoption labs." };
import Image from "next/image";
import { SYNTHESIS } from "../research-data";
import { EvidenceLens, ProgrammeConsole } from "../intelligence-ui";
import { LandscapeStory, PageHero, SiteFooter, SiteHeader } from "../site-shell";

const MICRO_CASE_REPORT = "/reports/UK_Micro_Accounting_Practice_AI_Adoption_Worked_Case_2026.pdf";

export default function OverviewPage() {
  return (
    <>
      <a className="skipLink" href="#main">Skip to project overview</a>
      <SiteHeader active="Overview" />
      <main className="multiPage overviewPage" id="main">
        <Desk page={2} overview />
        <PageHero
          links={[{"label": "Compare firms by size", "href": "/ai-in-business"}, {"label": "Explore sector findings", "href": "/sectors"}, {"label": "Test a workflow", "href": "/adoption-pathways"}]}
          kicker="Project overview"
          marker="UK · SME · AI · EVIDENCE"
          title="How are UK small businesses using AI?"
          introduction="Explore UK research by business size and sector, or try a fictional accounting or construction workflow. Each finding explains who was studied and what the figures can tell you."
        />

        <section className="overviewStatus" aria-label="Current publication status">
          <div><strong>5</strong><span>general reports</span></div>
          <div><strong>1</strong><span>cross-report synthesis</span></div>
          <div><strong>4</strong><span>accounting programme outputs</span></div>
          <div><strong>2</strong><span>interactive adoption labs</span></div>
        </section>

        <EvidenceLens />

        <section className="systemVisualFeature" aria-label="Accounting intelligence system visual">
          <Image
            alt="A small accounting team reviewing source documents and financial workflow screens within a connected AI control system."
            fill
            priority
            sizes="100vw"
            src="/og.png"
            unoptimized
          />
          <div className="systemVisualTelemetry" aria-hidden="true">
            <span>DOCUMENTS</span><i /><span>LEDGER</span><i /><span>REVIEW</span><i /><span>INSIGHT</span>
          </div>
          <div className="systemVisualCaption"><span>ACCOUNTING SYSTEM / 01</span><strong>Accountants review exceptions before posting.</strong></div>
        </section>

        <section className="pageSection purposeSection">
          <div className="sectionLead">
            <p className="kicker">Purpose</p>
            <h2>What can an SME conclude from the national figures?</h2>
          </div>
          <div className="purposeCopy">
            <p>
              Headline adoption percentages often combine different businesses,
              tools and definitions. DAL keeps the population, denominator,
              uncertainty and limitation attached to every finding.
            </p>
            <p>
              The result is a measured starting point for SME leaders, advisers and
              researchers—not a promotional claim or a single unexplained readiness score.
            </p>
            <a className="inlineLink" href="/about">Read about the project and its values</a>
          </div>
        </section>

        <LandscapeStory
          variant="city"
          src="/manchester-skyline-cc-by.jpg"
          alt="Manchester skyline under a dramatic evening sky."
          kicker="A NATIONAL SME LANDSCAPE"
          title="AI adoption will not look the same in every business centre."
          description="DAL moves beyond one headline market view to examine how size, sector, workflow and local operating conditions shape the decision to adopt."
          credit="Manchester skyline: Pete Morris / CC BY 2.0"
          creditHref="https://commons.wikimedia.org/wiki/File:Manchester_Skyline_2025.jpg"
        />

        <section className="pageSection evidenceArchitecture">
          <div className="sectionLead">
            <p className="kicker">Research model</p>
            <h2>Compare national findings, then test a sector workflow.</h2>
            <p>The national reports compare businesses by size. The sector studies examine individual workflows. The labs let readers test the controls those workflows require.</p>
          </div>
          <div className="architectureCards">
            <article>
              <span>01 · Foundation</span>
              <h3>AI in business</h3>
              <p>Five linked reports separate use, integration, governance, use cases and operational pathways by business size.</p>
              <a href="/ai-in-business">Explore the general evidence</a>
            </article>
            <article>
              <span>02 · Sector depth</span>
              <h3>Accounting SMEs</h3>
              <p>The first sector programme tests what those five dimensions mean inside accounting work.</p>
              <a href="/sectors/accounting">Explore accounting AI readiness</a>
            </article>
            <article>
              <span>03 · Practical application</span>
              <h3>AI in practice</h3>
              <p>Interactive business and technical cases show how adoption changes a workflow—and which controls make it credible.</p>
              <a href="/adoption-pathways">Explore practical adoption</a>
            </article>
          </div>
        </section>

        <section className="pageSection accountingProgrammeOverview" id="accounting-research" style={{ scrollMarginTop: "7.5rem" }}>
          <div className="sectionLead">
            <p className="kicker">Accounting research programme</p>
            <h2>One accounting programme. Four questions leaders need answered.</h2>
            <p>How far has adoption progressed? Where is value supported? What changes during implementation? What does an AI-enabled accounting cycle look like in use?</p>
          </div>
          <ProgrammeConsole />
        </section>

        <section className="pageSection currentRelease">
          <div>
            <p className="kicker light">Accounting AI Experience Lab · worked example</p>
            <h2>Review a fictional client’s monthly accounts.</h2>
            <p>
              Move one fictional client from source records to ledger review,
              reconciliation, close and insight. Compare operating methods and see
              where professional review, exceptions and safe stops remain essential.
            </p>
          </div>
          <div className="releaseActions">
            <a className="lightButton" href="/adoption-pathways/accounting-micro-case-study">Start the test drive</a>
            <a href={MICRO_CASE_REPORT}>Download the supporting report</a>
            <a href={SYNTHESIS.href}>Read the general synthesis</a>
          </div>
        </section>

        <section className="pageSection futureSection" id="future" style={{ scrollMarginTop: "7.5rem" }}>
          <div className="sectionLead">
            <p className="kicker">Future goals</p>
            <h2>Build the evidence base from adoption signals to measured business value.</h2>
          </div>
          <ol className="futureRoadmap">
            <li><span>Now</span><div><strong>Complete the current-state baseline</strong><p>Maintain general and accounting-sector adoption evidence as new secondary data becomes available.</p></div></li>
            <li><span>Next</span><div><strong>Study beneficial adoption</strong><p>Assess which workflows, system types and implementation methods create measurable value for practices and client businesses.</p></div></li>
            <li><span>Then</span><div><strong>Extend sector coverage</strong><p>Develop technology and financial-services reports where the evidence supports defensible sector comparison.</p></div></li>
            <li><span>Long term</span><div><strong>Turn research into decision tools</strong><p>Create transparent benchmarks and practical guidance while keeping claims traceable to evidence.</p></div></li>
          </ol>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
