/**
 * agentProgram — every number in the Botlify agent program, in one place.
 * Pages, the earnings calculator and the agent dashboard read these; never
 * hard-code them. The backend ledger uses the same values in
 * backend/src/config/agentProgram.js; keep the two in step.
 */
export const agentProgram = Object.freeze({
  rate: 0.2, // 20% of what the hotel pays
  months: 12, // per hotel, from its first paid month
  payoutMinimum: 50, // USD; below this, the balance rolls over to next month
});

/** "20%" */
export const AGENT_RATE_LABEL = `${Math.round(agentProgram.rate * 100)}%`;
/** "12 months" */
export const AGENT_MONTHS_LABEL = `${agentProgram.months} months`;
/** "$50" */
export const AGENT_MINIMUM_LABEL = `$${agentProgram.payoutMinimum}`;
/** "20% of what each hotel pays, for its first 12 paid months" */
export const AGENT_DEAL = `${AGENT_RATE_LABEL} of what each hotel pays, for its first ${agentProgram.months} paid months`;
