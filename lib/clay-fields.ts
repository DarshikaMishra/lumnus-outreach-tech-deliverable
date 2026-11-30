const slots = [1, 2, 3];

const fields = {
  name: ["string", "Team or business function name"],
  basis: ["string", "Exactly publicly_named or inferred"],
  project: ["string", "Distinct proposed project"],
  pilot: ["string", "Small concrete pilot deliverable"],
  url: ["url", "Public source URL supporting the strongest relevant fact"],
  fact: ["string", "Specific factual claim the source supports"],
  retrieval: ["string", "Exactly reported_retrieved, unavailable, or not_checked"],
  excerpt: ["string", "Short verbatim excerpt. Leave empty if exact text is unavailable."],
  hypothesis: ["string", "Inferred opportunity or need, stated as a hypothesis"],
  verify: ["string", "Claims and assumptions to verify"],
  benefit: ["string", "Potential benefit"],
  access: ["string", "Client data and access required"],
  recipient: ["string", "Suggested recipient role"],
  evidence_score: ["number", "Evidence score, integer from 1 to 5"],
  evidence_reason: ["string", "Reason for evidence score"],
  feasibility_score: ["number", "Feasibility score, integer from 1 to 5"],
  feasibility_reason: ["string", "Reason for feasibility score"],
  value_score: ["number", "Value score, integer from 1 to 5"],
  value_reason: ["string", "Reason for value score"],
  rank_reason: ["string", "Reason for this first-contact ranking"],
  subject: ["string", "Tailored email subject"],
  email: ["string", "Tailored email body"],
};

export const clayOutputFields = {
  outcome: { type: "string", description: "Exactly complete, needs_clarification, or insufficient_evidence" },
  ...Object.fromEntries(slots.flatMap((rank) => Object.entries(fields).map(([key, [type, description]]) =>
    [`team_${rank}_${key}`, { type, description: `Rank ${rank}: ${description}` }]
  ))),
};

export function assembleClayFields(fields: Record<string, unknown>) {
  return {
    opportunities: slots.map((rank) => {
      const get = (key: string) => fields[`team_${rank}_${key}`];
      return {
        rank,
        team: get("name"),
        teamBasis: get("basis"),
        project: get("project"),
        pilot: get("pilot"),
        evidence: [{ url: get("url"), fact: get("fact"), retrieval: get("retrieval"), excerpt: get("excerpt") ?? "" }],
        hypothesis: get("hypothesis"),
        verificationNotes: get("verify"),
        benefit: get("benefit"),
        access: get("access"),
        recipientRole: get("recipient"),
        scores: {
          evidence: { score: get("evidence_score"), reason: get("evidence_reason") },
          feasibility: { score: get("feasibility_score"), reason: get("feasibility_reason") },
          value: { score: get("value_score"), reason: get("value_reason") },
        },
        rankReason: get("rank_reason"),
        draft: { subject: get("subject"), body: get("email") },
      };
    }),
  };
}
