import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { DemoBadge, GlassCard, PageHeader, RiskBadge } from "../../demo/DemoUI";
import { OPERION_AVIATION_DEMONSTRATION_CONTRACTS } from "../../../../shared/operionAviationDemonstrationFixtures.js";

function EvidenceLink({ contract, evidenceId }) {
  const evidence = contract.evidence.find((item) => item.id === evidenceId);
  if (!evidence) return <small>Source evidence withheld</small>;
  return (
    <details className="od-evidence">
      <summary>{evidence.locator} · Page {evidence.page ?? "unavailable"}</summary>
      <blockquote>“{evidence.excerpt}”</blockquote>
      <p>Synthetic source evidence · no customer document.</p>
    </details>
  );
}

export default function AviationContractDemonstration() {
  const [query, setQuery] = useState("");

  const demonstrationContracts = useMemo(() => OPERION_AVIATION_DEMONSTRATION_CONTRACTS, []);

  const needle = query.trim().toLowerCase();
  const findSections = (contract) => {
    const findings = [
      ...contract.clauses.map((item) => ({ kind: "Clause", title: item.title, text: item.text, evidenceId: item.evidenceId })),
      ...contract.obligations.map((item) => ({ kind: "Obligation", title: item.title, text: `${item.actor} · ${item.action} · ${item.object} · ${item.timing}`, evidenceId: item.evidenceId })),
      ...contract.deadlines.map((item) => ({ kind: "Deadline", title: item.title, text: `${item.timing} · ${item.trigger}`, evidenceId: item.evidenceId })),
      ...contract.risks.map((item) => ({ kind: "Risk", title: item.title, text: `${item.rationale} ${item.consequence}`, evidenceId: item.evidenceIds?.[0] })),
      ...contract.recommendations.map((item) => ({ kind: "Recommendation", title: item.title, text: item.action, evidenceId: item.evidenceId })),
    ];
    if (!needle) return findings;
    return findings.filter((item) => `${item.kind} ${item.title} ${item.text}`.toLowerCase().includes(needle));
  };

  return (
    <div className="od-dashboard-page">
      <PageHeader
        eyebrow="Operator demonstration / synthetic aviation contracts"
        title="Aviation Contract Intelligence"
        description="Demonstrate what the contract says, who must act, what is due, what could go wrong and which source supports each finding."
        actions={<DemoBadge>SYNTHETIC ONLY</DemoBadge>}
      >
        <div className="od-command-disclosure">
          Synthetic lease and MRO data only. No customer upload, hosted persistence, tenant-isolation claim,
          external AI provider, or production API is involved.
          Unsupported evidence is withheld rather than substituted.
        </div>
      </PageHeader>

      <label className="od-filter-bar" htmlFor="aviation-demo-search">
        <Search size={17} />
        <input
          id="aviation-demo-search"
          type="search"
          aria-label="Search leases, MRO, dates, obligations, risks..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search leases, MRO, dates, obligations, risks..."
        />
      </label>

      {demonstrationContracts.map((contract) => (
        <section key={contract.id} aria-label={contract.title}>
          <GlassCard
            title={contract.title}
            eyebrow={`${contract.contractId} · ${contract.type}`}
            action={<RiskBadge severity={contract.health === "Not scored" ? "Unscored" : contract.health} />}
          >
            <dl className="od-detail-list">
              <div><dt>Counterparty</dt><dd>{contract.counterparty}</dd></div>
              <div><dt>Aircraft / Engine</dt><dd>{contract.aircraft ? `${contract.aircraft.registration} · ${contract.aircraft.model}` : "Engine ESN-TEST-100"}</dd></div>
              <div><dt>Term</dt><dd>{contract.effective} to {contract.expiry}</dd></div>
              <div><dt>Prepared findings</dt><dd>{contract.obligations.length} obligations · {contract.deadlines.length} deadlines · {contract.risks.length} risks</dd></div>
            </dl>

            <div className="od-finding-grid">
              {findSections(contract).map((finding) => (
                <article className="od-finding-card" key={`${finding.kind}-${finding.title}-${finding.text}`}>
                  <header>
                    <div><span>{finding.kind}</span><h2>{finding.title}</h2></div>
                  </header>
                  <p>{finding.text}</p>
                  <EvidenceLink contract={contract} evidenceId={finding.evidenceId} />
                </article>
              ))}
              {needle && findSections(contract).length === 0 && (
                <p role="status">No grounded result is available for this search. No unsupported evidence was substituted.</p>
              )}
            </div>

            <div className="od-workspace-tabs" aria-label="Open contract workspace views">
              <span>Clauses</span>
              <span>Obligations</span>
              <span>Deadlines</span>
              <span>Risks</span>
              <span>Evidence</span>
            </div>
          </GlassCard>
        </section>
      ))}
    </div>
  );
}
