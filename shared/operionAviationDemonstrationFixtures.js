export const OPERION_AVIATION_DEMONSTRATION_CONTRACTS = Object.freeze([
  Object.freeze({
    synthetic: true,
    id: "operion-synthetic-aircraft-lease",
    title: "Aircraft Lease Agreement",
    contractId: "OPN-2025-00124",
    type: "Aircraft Operating Lease",
    counterparty: "Aviation Partners Ltd.",
    lessor: "Aviation Partners Ltd.",
    lessee: "Skyward Airlines",
    aircraft: { registration: "G-OPER", model: "B787-9", manufacturer: "Boeing" },
    effective: "01 Jan 2025",
    expiry: "31 Dec 2032",
    health: "High",
    clauses: Object.freeze([
      { id: "cl-return", number: "22.4", title: "Aircraft Return Conditions", category: "Return Conditions", text: "On the Termination Date, the Lessee shall return the Aircraft in airworthy condition with complete technical records. Failure to satisfy the return conditions may result in remediation costs and late-return fees.", evidenceId: "ev-return" },
      { id: "cl-term", number: "18.2", title: "Termination Rights", category: "Termination", text: "The Lessor may terminate this Agreement immediately upon written notice if the Lessee fails to return the Aircraft within 30 days of the Termination Date.", evidenceId: "ev-termination" },
      { id: "cl-ins", number: "12.1", title: "Insurance Requirements", category: "Insurance", text: "The Lessee shall maintain hull and liability insurance throughout the Term and provide evidence of renewal no later than fifteen days before expiry.", evidenceId: "ev-insurance" },
      { id: "cl-maint", number: "14.3", title: "Maintenance Records", category: "Maintenance", text: "The Lessee shall maintain complete technical records and deliver updated records within ten Business Days following each shop visit.", evidenceId: "ev-maintenance" },
      { id: "cl-rent", number: "5.1", title: "Rent Payment", category: "Payment", text: "Rent shall be paid monthly in advance on the first Business Day of each calendar month.", evidenceId: "ev-payment" },
    ]),
    obligations: Object.freeze([
      { id: "ob-ins", title: "Maintain insurance coverage", actor: "Lessee", action: "Maintain", object: "Hull and liability insurance", timing: "Throughout the Term", category: "Insurance", evidenceId: "ev-insurance" },
      { id: "ob-return", title: "Return aircraft in airworthy condition", actor: "Lessee", action: "Return", object: "Aircraft and records", timing: "On the Termination Date", category: "Redelivery", evidenceId: "ev-return" },
      { id: "ob-records", title: "Provide maintenance records", actor: "Lessee", action: "Deliver", object: "Updated technical records", timing: "Within 10 Business Days after each shop visit", category: "Maintenance", evidenceId: "ev-maintenance" },
      { id: "ob-rent", title: "Pay rent monthly in advance", actor: "Lessee", action: "Pay", object: "Monthly rent", timing: "First Business Day of each month", category: "Payment", evidenceId: "ev-payment" },
    ]),
    deadlines: Object.freeze([
      { id: "dl-ins", title: "Insurance renewal evidence", type: "Relative", timing: "15 days before policy expiry", evidenceId: "ev-insurance" },
      { id: "dl-records", title: "Maintenance records delivery", type: "Event-based", timing: "Within 10 Business Days", evidenceId: "ev-maintenance" },
      { id: "dl-rent", title: "Monthly rent payment", type: "Recurring", timing: "First Business Day of each month", evidenceId: "ev-payment" },
      { id: "dl-return", title: "Aircraft redelivery", type: "Absolute", timing: "31 Dec 2032", evidenceId: "ev-return" },
    ]),
    risks: Object.freeze([
      { id: "rk-return", title: "Aircraft return-condition exposure", category: "Return Conditions", severity: "Critical", rationale: "The aircraft and technical records must satisfy contractual redelivery conditions.", consequence: "Remediation costs and late-return fees.", evidenceIds: ["ev-return", "ev-termination"] },
      { id: "rk-maint", title: "Incomplete maintenance records", category: "Maintenance", severity: "High", rationale: "Missing technical records may impair redelivery acceptance.", consequence: "Remediation and delayed acceptance.", evidenceIds: ["ev-maintenance"] },
      { id: "rk-ins", title: "Insurance evidence lapse", category: "Insurance", severity: "Medium", rationale: "Renewal evidence must be provided before policy expiry.", consequence: "Potential contractual default exposure.", evidenceIds: ["ev-insurance"] },
    ]),
    recommendations: Object.freeze([
      { id: "rec-return", title: "Begin a redelivery compliance review", action: "Assign an owner and reconcile technical records against the return conditions before redelivery.", evidenceId: "ev-return" },
      { id: "rec-maint", title: "Close maintenance-record gaps", action: "Review shop-visit records and required delivery dates with Fleet Operations.", evidenceId: "ev-maintenance" },
      { id: "rec-ins", title: "Verify renewal evidence", action: "Confirm the policy expiry date and obtain renewal evidence in time.", evidenceId: "ev-insurance" },
    ]),
    evidence: Object.freeze([
      { id: "ev-return", page: 89, locator: "Clause 22.4 - Aircraft Return Conditions", excerpt: "On the Termination Date, the Lessee shall return the Aircraft in airworthy condition with complete technical records. Failure to satisfy the return conditions may result in remediation costs and late-return fees.", synthetic: true },
      { id: "ev-termination", page: 74, locator: "Section 18.2 - Termination Rights", excerpt: "The Lessor may terminate this Agreement immediately upon written notice if the Lessee fails to return the Aircraft within 30 days of the Termination Date.", synthetic: true },
      { id: "ev-insurance", page: 42, locator: "Section 12.1 - Insurance", excerpt: "The Lessee shall maintain hull and liability insurance throughout the Term and provide evidence of renewal no later than fifteen days before expiry.", synthetic: true },
      { id: "ev-maintenance", page: 51, locator: "Section 14.3 - Maintenance Records", excerpt: "The Lessee shall maintain complete technical records and deliver updated records within ten Business Days following each shop visit.", synthetic: true },
      { id: "ev-payment", page: 18, locator: "Section 5.1 - Rent", excerpt: "Rent shall be paid monthly in advance on the first Business Day of each calendar month.", synthetic: true },
    ]),
  }),
  Object.freeze({
    synthetic: true,
    id: "operion-synthetic-mro",
    title: "Synthetic MRO Indexation Agreement",
    contractId: "SYN-MRO-2026-74",
    type: "MRO Agreement",
    counterparty: "Synthetic Aviation Maintenance Ltd",
    lessor: "Synthetic Aviation Maintenance Ltd",
    lessee: "Skyward Airlines",
    aircraft: null,
    engine: "ESN-TEST-100",
    effective: "01 Jan 2026",
    expiry: "31 Dec 2028",
    health: "Unscored",
    clauses: Object.freeze([
      { id: "cl-mro-service", number: "1", title: "Maintenance services", category: "Maintenance", text: "The MRO Provider shall overhaul Engine ESN-TEST-100 and deliver the serviceable engine within 30 days after acceptance.", evidenceId: "ev-mro-service" },
      { id: "cl-mro-payment", number: "2", title: "Shop-visit payment", category: "Payment", text: "The Airline shall pay the fixed shop visit fee of USD 80,000 on 15 March 2027.", evidenceId: "ev-mro-payment" },
      { id: "cl-mro-records", number: "3", title: "Maintenance records", category: "Maintenance", text: "The MRO Provider shall provide complete shop visit records within 5 business days after redelivery.", evidenceId: "ev-mro-records" },
      { id: "cl-mro-liability", number: "4", title: "Liability and indemnity", category: "Liability", text: "The MRO Provider indemnifies the Airline for all losses arising from negligent maintenance.", evidenceId: "ev-mro-liability" },
      { id: "cl-mro-delay", number: "5", title: "Late-delivery penalties", category: "Penalty", text: "Late delivery incurs liquidated damages of EUR 100,000.", evidenceId: "ev-mro-delay" },
      { id: "cl-mro-indexation", number: "7.3", title: "Annual CPI indexation", category: "Indexation", text: "Annual CPI indexation. Index series CUUR0000SA0. Baseline price USD 100,000 per year. Adjustment is capped at 3% and floors at 0%.", evidenceId: "ev-mro-indexation" },
    ]),
    obligations: Object.freeze([
      { id: "ob-mro-service", title: "Overhaul and return the engine", actor: "MRO Provider", action: "Overhaul and deliver", object: "Engine ESN-TEST-100", timing: "Within 30 days after acceptance", category: "Maintenance", evidenceId: "ev-mro-service" },
      { id: "ob-mro-payment", title: "Pay the fixed shop-visit fee", actor: "Airline", action: "Pay", object: "USD 80,000", timing: "15 March 2027", category: "Payment", evidenceId: "ev-mro-payment" },
      { id: "ob-mro-records", title: "Provide complete shop-visit records", actor: "MRO Provider", action: "Provide", object: "Shop-visit records", timing: "Within 5 business days after redelivery", category: "Maintenance records", evidenceId: "ev-mro-records" },
      { id: "ob-mro-indexation", title: "Review annual indexed price", actor: "Customer", action: "Review and accept or challenge", object: "Formula-based MRO price", timing: "2027-01-01", category: "Indexation", evidenceId: "ev-mro-indexation" },
    ]),
    deadlines: Object.freeze([
      { id: "dl-mro-service", title: "Engine overhaul delivery", type: "Relative", timing: "Within 30 days after acceptance", evidenceId: "ev-mro-service" },
      { id: "dl-mro-payment", title: "Shop-visit fee payment", type: "Absolute", timing: "15 March 2027", evidenceId: "ev-mro-payment" },
      { id: "dl-mro-records", title: "Maintenance records delivery", type: "Relative", timing: "Within 5 business days after redelivery", evidenceId: "ev-mro-records" },
      { id: "dl-mro-indexation", title: "Synthetic indexation notice review", type: "Absolute", timing: "2026-12-02", evidenceId: "ev-mro-indexation" },
    ]),
    risks: Object.freeze([
      { id: "rk-mro-delay", title: "Late-engine delivery exposure", category: "Maintenance", severity: "High", rationale: "Late delivery is linked to liquidated damages.", consequence: "EUR 100,000 potential penalty exposure.", evidenceIds: ["ev-mro-delay", "ev-mro-service"] },
      { id: "rk-mro-liability", title: "Broad maintenance indemnity", category: "Liability", severity: "High", rationale: "The MRO Provider indemnifies the Airline for all losses arising from negligent maintenance.", consequence: "Loss allocation and covered-cause scope require review.", evidenceIds: ["ev-mro-liability"] },
      { id: "rk-mro-indexation", title: "Synthetic MRO price escalation", category: "Indexation", severity: "Unscored", rationale: "The prepared formula caps the annual adjustment at 3%.", consequence: "Illustrative annual price can be USD 103,000; no invoice or net exposure is established.", evidenceIds: ["ev-mro-indexation"] },
    ]),
    recommendations: Object.freeze([
      { id: "rec-mro-delay", title: "Track overhaul acceptance and delivery", action: "Monitor the acceptance date and contract notice process before the 30-day deadline.", evidenceId: "ev-mro-service" },
      { id: "rec-mro-liability", title: "Review the indemnity scope", action: "Assign a contract owner to review negligence scope, carve-outs and mitigation.", evidenceId: "ev-mro-liability" },
      { id: "rec-mro-indexation", title: "Review the index mechanism", action: "Confirm the index identity, baseline, cap, notice and review date before accepting a revised price.", evidenceId: "ev-mro-indexation" },
    ]),
    evidence: Object.freeze([
      { id: "ev-mro-service", page: 1, locator: "Synthetic MRO clause 1 - Maintenance services", excerpt: "The MRO Provider shall overhaul Engine ESN-TEST-100 and deliver the serviceable engine within 30 days after acceptance.", synthetic: true },
      { id: "ev-mro-payment", page: 2, locator: "Synthetic MRO clause 2 - Payment", excerpt: "The Airline shall pay the fixed shop visit fee of USD 80,000 on 15 March 2027.", synthetic: true },
      { id: "ev-mro-records", page: 3, locator: "Synthetic MRO clause 3 - Maintenance records", excerpt: "The MRO Provider shall provide complete shop visit records within 5 business days after redelivery.", synthetic: true },
      { id: "ev-mro-liability", page: 4, locator: "Synthetic MRO clause 4 - Liability and indemnity", excerpt: "The MRO Provider indemnifies the Airline for all losses arising from negligent maintenance.", synthetic: true },
      { id: "ev-mro-delay", page: 5, locator: "Synthetic MRO clause 5 - Late-delivery penalties", excerpt: "Late delivery incurs liquidated damages of EUR 100,000.", synthetic: true },
      { id: "ev-mro-indexation", page: 12, locator: "Synthetic MRO clause 7.3 - Annual CPI indexation", excerpt: "Annual CPI indexation. Index series CUUR0000SA0. Baseline price USD 100,000 per year. Adjustment is capped at 3% and floors at 0%.", synthetic: true },
    ]),
  }),
]);

export function getOperionAviationDemonstrationEvidence(contractId, evidenceId) {
  return OPERION_AVIATION_DEMONSTRATION_CONTRACTS
    .find((contract) => contract.id === contractId)
    ?.evidence.find((evidence) => evidence.id === evidenceId);
}
