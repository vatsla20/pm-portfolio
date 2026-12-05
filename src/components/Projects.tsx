import Rail from "./Rail";
import Morph from "./Morph";

const projects = [
  {
    title: "AI Anomaly Detection & Forecasting Platform — 0 to 1",
    outcome:
      "Shipped a production AI/ML SaaS product end-to-end — from zero requirements to live multi-tenant deployment — within SAP API Management",
    role: "Led",
    domain: "Enterprise SaaS",
    tags: ["0-to-1 product", "Roadmap ownership", "Cross-functional coordination", "Multi-tenant architecture", "AI/ML integration", "Release management"],
    description:
      "The problem: SAP API Management lacked intelligent anomaly detection, leaving customers reactive to API failures. I owned the complete product lifecycle — writing requirements, designing the data architecture in CAP CDS, coordinating across AI, infra, security, and frontend teams, and managing releases across a multi-tenant, multi-instance environment. I defined data flows for IaaS platform communication, implemented authentication and authorisation, and managed large-scale training and inference pipelines with end-to-end data integrity guarantees. This was a greenfield product: no blueprint, no existing codebase — just a customer need and a team to coordinate.",
  },
  {
    title: "Invent for Customer — AI Candidate Verification System",
    outcome:
      "Won SAP's company-wide Invent for Customer hackathon — judged on customer impact, feasibility, and innovation",
    role: "Led · Winner",
    domain: "HR Tech / GenAI",
    tags: ["Customer discovery", "Problem framing", "GenAI", "0-to-1 execution", "Business case", "Patent pending"],
    description:
      "The problem: candidate verification in hiring is slow, fraud-prone, and document-heavy — costing recruiters hours per hire. I led problem discovery, defined the solution scope, and built an AI-based verification system that reconciles candidate documents using phonetic name fusion and graph-based consistency analysis. The win wasn't the technical execution — it was identifying the right customer pain, framing the right solution, and making a compelling case for its business value. This is the foundation of my patent-pending identity verification architecture.",
  },
  {
    title: "DentistAI — AI Evaluation Framework for a WhatsApp Booking Bot",
    outcome:
      "Designed the AI metrics framework and a version-controlled golden-set eval that caught a missing safety metric before it could ship",
    role: "Led",
    domain: "Healthcare / Conversational AI",
    tags: ["AI product metrics", "LLM evaluation", "AI safety", "Hallucination & escalation", "Multilingual NLP", "Eval-driven development"],
    description:
      "The problem: a WhatsApp booking bot for Indian dental clinics (Hindi/English) is only as good as its worst failure — a hallucinated slot, a misread intent, or worse, a bot casually dispensing medical advice. I built the full AI metrics framework (North Star: AI-Assisted Booking Completion Rate, laddered into Quality / Safety / Efficiency layers) and then the artifact that makes it real: a labeled golden-set eval dataset stratified to the production language mix (40% Hindi, 30% code-switched) so the bot can't ace an English-skewed dashboard and fail in Pune. The set is safety-weighted — intent, slot-filling, hallucination grounding, graceful escalation, and clinical-advice refusal — with a runnable grader enforcing the language guardrail. Building the eval surfaced a gap in my own metrics: a dental bot needs a dedicated Clinical-advice Refusal metric (never diagnose, never dose, redirect emergencies), which I then wrote back into the framework and launch gates. The PM motion on display: metrics → eval → caught a gap → closed it.",
    link: "https://github.com/vatsl20/pm-dentist",
  },
  {
    title: "PM Doc — Industry-Standard PM Document Co-Pilot",
    outcome:
      "Built a reusable Claude Code skill that probes for context, then generates 34 cross-team-ready PM document types in standard format — with first-class AI eval coverage",
    role: "Built",
    domain: "Developer Tools / AI",
    tags: ["AI tooling", "PM systems", "LLM prompting", "AI evals", "Progressive disclosure", "Self-initiated"],
    description:
      "The problem: PM documents drift from industry standards, and AI products in particular ship with thin eval coverage — missing failure modes, no launch thresholds, overstated eval scope. I built PM Doc, a portable Claude Code skill that acts as a document co-pilot: it scans the working directory for context, probes with domain-specific questions until it has a clear picture, then generates the document in the exact headers and tables reviewers expect. It covers 34 doc types across discovery, prioritization, planning, AI-specific, and post-launch — including an AI Eval Spec that enumerates input edge cases, behavior failure modes (hallucination, sycophancy, over/under-refusal), safety scenarios with severity and thresholds, and a mandatory Limitations section. Architected for production: a lean entry file routes to per-document templates loaded on demand (progressive disclosure), so it stays fast regardless of coverage, and the whole folder drops into any project self-contained.",
    link: "https://github.com/vatsla20/pm-doc",
  },
  {
    title: "Tenant Decommissioning Automation — Operational Risk Elimination",
    outcome:
      "Reduced decommissioning turnaround time by 90% · Eliminated manual error risk · Enforced governance at every step",
    role: "Led",
    domain: "Platform / Internal Tool",
    tags: ["Process improvement", "Risk identification", "Workflow automation", "Governance design", "Stakeholder alignment"],
    description:
      "The problem: tenant decommissioning at SAP Signavio was entirely manual — no audit trail, no standard process, slow execution, and a growing liability as the platform scaled. I identified this as an unacceptable operational risk, made the case for automation, and architected a governed workflow with built-in audit controls. The result transformed a multi-hour, error-prone process into a reliable, repeatable system. This is a textbook PM motion: spot a silent pain point, quantify the risk, define the solution, and ship it.",
  },
  {
    title: "Daily PM Dashboard — AI News Synthesis Pipeline",
    outcome:
      "Built a zero-API-key news pipeline that fetches 30+ sources, dedupes with a local LLM, and renders a filterable daily briefing",
    role: "Built",
    domain: "Developer Tools / AI",
    tags: ["AI tooling", "LLM prompting", "RSS/feed parsing", "React", "Self-initiated", "Developer productivity"],
    description:
      "The problem: staying current on AI and product news requires scanning dozens of sites daily — noisy, repetitive, and time-consuming. I built a fully local pipeline: a shell script fetches RSS/Atom feeds, Hacker News, Reddit, YouTube, and company blogs from a curated source list; pipes all items through an LLM-powered synthesis prompt that deduplicates overlapping stories and writes neutral multi-source briefs; and writes the result as a flat JSON file consumed by a React dashboard. The pipeline runs on zero API keys and zero backend — just curl, jq, and a local LLM CLI. The dashboard shows animated brief cards filterable by topic (AI in products / product strategy / business moves) with source-link chips and inline video embeds. A refresh button re-runs the full pipeline live.",
  },
  {
    title: "LLM + RAG Conversational Analytics Tool for API Management",
    outcome:
      "Extended the API Management platform with natural-language querying — reducing time-to-insight for API performance monitoring",
    role: "Led",
    domain: "Developer Tools / AI",
    tags: ["User insight gap", "LLM / RAG", "Platform extension", "Self-initiated", "Recommendation systems"],
    description:
      "The problem: API performance data lived in dashboards that required users to know exactly what to look for. I identified this as a usability gap — power users were spending disproportionate time hunting for insights. I designed and built an LLM + RAG-based conversational tool that let users query API analytics in plain language, and paired it with a recommendation engine that surfaced contextual guidance for anomaly scenarios. The project required no stakeholder mandate — I saw the gap, defined the solution, and shipped it as a platform extension.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="band on-dark" data-say="Keep scrolling. The projects glide past.">
      <div className="wrap sec-head" style={{ marginBottom: 0 }}>
        <Morph as="h2" text="Featured Projects" className="h2" />
        <p>Case studies demonstrating product thinking, execution, and impact. Each project highlights a different PM skill set.</p>
      </div>
      <Rail label="Projects" count={projects.length}>
        {projects.map((project) => (
          <article key={project.title} className="project" role="listitem">
            <div className="project-top">
              <span className="badge">{project.domain}</span>
              <span className={`badge ${project.role.includes("Winner") ? "hot" : "ghost"}`}>{project.role}</span>
            </div>
            <h3>{project.title}</h3>
            <p className="outcome">{project.outcome}</p>
            <p className="desc dfull">{project.description}</p>
            <div className="chips d60">
              {project.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
            </div>
            {project.link && (
              <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                View repository →
              </a>
            )}
          </article>
        ))}
      </Rail>
    </section>
  );
}
