/**
 * /agents/terms — the Botlify Agent Terms. Agents tick "I agree to the Agent
 * Terms" on the join form. Numbers come from @/config/agentProgram.
 * Bump agentProgram.termsVersion on the backend when these change materially.
 */
import { Link } from "react-router-dom";
import { AGENT_MINIMUM_LABEL, AGENT_RATE_LABEL, agentProgram } from "@/config/agentProgram";

const UPDATED = "2 December 2026";

const SECTIONS = [
  {
    title: "1. What this is",
    body: [
      "These terms apply when you join the Botlify agent program (\"you\", the agent) to introduce hotels to Botlify (\"we\", \"us\"). Joining is free.",
      "You are an independent partner, not an employee, worker or legal representative of Botlify. You can't sign contracts or make promises on our behalf.",
      "The program is non-exclusive: you may promote other products, and we may work with other agents in the same city or country.",
    ],
  },
  {
    title: "2. Approval and your code",
    body: [
      "We review every application, usually within a day or two, and may decline one without giving a reason.",
      "Once approved, we email you a personal agent code and link. A hotel is linked to you when it enters your code during setup or signs up from your link. A hotel already linked to another agent can't be moved to you.",
    ],
  },
  {
    title: "3. What you earn",
    body: [
      `You earn ${AGENT_RATE_LABEL} of every successful payment a hotel linked to you makes to Botlify, for that hotel's first ${agentProgram.months} paid months.`,
      "Commission starts with the hotel's first paid month. Nothing is earned during a free trial, or on payments that are refunded or charged back.",
      `An annual plan counts as ${agentProgram.months} paid months: you earn ${AGENT_RATE_LABEL} of the annual price once, when the hotel pays it.`,
      "Commission is calculated on the amount the hotel actually pays, excluding taxes.",
    ],
  },
  {
    title: "4. How you're paid",
    body: [
      "We pay once a month, via Wise or bank transfer, to the details in your agent dashboard. You're responsible for keeping those details correct.",
      `The minimum payout is ${AGENT_MINIMUM_LABEL}. If your balance is lower, it rolls over to the next month until it reaches ${AGENT_MINIMUM_LABEL}.`,
      "Payouts are in US dollars. Transfer fees charged by your bank or Wise, and any taxes on your earnings, are your responsibility.",
    ],
  },
  {
    title: "5. How you may promote Botlify",
    body: [
      "Visit, call or email hotels you have a genuine reason to contact, and describe Botlify honestly.",
      "Not allowed: unsolicited bulk or marketing emails (spam), cold or bulk WhatsApp messages, false or misleading claims about Botlify, its prices or its results, discounts or deals we haven't approved in writing, and using the Botlify name or logo in ads or domain names without our permission.",
      "Breaking these rules can lead to immediate suspension, and commission linked to the breach may be withheld.",
    ],
  },
  {
    title: "6. Changes and ending the agreement",
    body: [
      "You can leave the program at any time by telling us.",
      "Botlify may end this agreement, or change commission rates or these terms, with 30 days' notice by email. Commission you have already earned before the change or the end date is still paid.",
      "We may suspend an agent straight away for a serious breach of section 5 or for fraud.",
    ],
  },
  {
    title: "7. Everything else",
    body: [
      "We handle your personal data as described in our Privacy Policy. Hotel data you see in your dashboard is confidential and may only be used to help that hotel.",
      "Questions about these terms? Send them from the Help tab in your agent dashboard, or email contactus@botlify.site.",
    ],
  },
];

export default function AgentTermsPage() {
  return (
    <div className="bg-white font-geist text-ink-950">
      <section className="border-b border-ink-950/70 bg-offwhite">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-600">Agent program</p>
          <h1 className="font-display mt-3 text-[40px] font-extrabold leading-[1] tracking-[-0.045em] sm:text-[56px]">Agent Terms</h1>
          <p className="mt-4 text-[15px] text-ink-600">Last updated {UPDATED}</p>
          <ul className="mt-6 grid gap-2 text-[15px] text-ink-800 sm:grid-cols-2">
            {[
              `${AGENT_RATE_LABEL} of hotel payments for ${agentProgram.months} paid months`,
              `${AGENT_MINIMUM_LABEL} minimum payout`,
              "Paid monthly via Wise or bank transfer",
              "Non-exclusive, 30 days' notice for changes",
            ].map((t) => (
              <li key={t} className="rounded-xl border border-ink-950 bg-white px-4 py-3 font-medium">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        {SECTIONS.map((s) => (
          <section key={s.title} className="mb-10">
            <h2 className="font-display text-[24px] font-extrabold tracking-[-0.03em]">{s.title}</h2>
            {s.body.map((p) => (
              <p key={p} className="mt-3 text-[15.5px] leading-relaxed text-ink-700">
                {p}
              </p>
            ))}
          </section>
        ))}
        <div className="mt-12 flex flex-wrap gap-3">
          <Link to="/agents/join" className="inline-flex h-12 items-center rounded-full border border-ink-950 bg-brand-500 px-6 text-[15px] font-semibold text-onbrand hover:-translate-y-0.5">
            Become an agent
          </Link>
          <Link to="/agents" className="inline-flex h-12 items-center rounded-full border-[1.5px] border-ink-950 px-6 text-[15px] font-semibold hover:bg-ink-950 hover:text-white">
            Back to the agent program
          </Link>
        </div>
      </article>
    </div>
  );
}
