"use client";

import { ECO_RULES, RULE_GROUPS, RULES_LEAD, RULES_TITLE } from "@/domain/data/rules";
import { useTranslation } from "@/hooks/use-translation";

export default function RulesPage() {
  const { loc } = useTranslation();

  return (
    <div className="text-[#1C2416]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1C3A2E]/55">
        EcoQazaqstan
      </p>
      <h1 className="mt-2 font-display text-4xl leading-tight md:text-5xl">
        {loc(RULES_TITLE)}
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#1C2416]/75 md:text-base">
        {loc(RULES_LEAD)}
      </p>

      <nav className="mt-8 flex flex-wrap gap-2" aria-label="Rule groups">
        {RULE_GROUPS.map((group) => (
          <a
            key={group.id}
            href={`#${group.id}`}
            className="border border-[#1C3A2E]/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#1C3A2E] hover:bg-[#1C3A2E] hover:text-[#F4EFE4]"
          >
            {loc(group.title)}
          </a>
        ))}
      </nav>

      <div className="mt-12 space-y-14">
        {RULE_GROUPS.map((group) => {
          const rules = ECO_RULES.filter((rule) => rule.groupId === group.id);
          return (
            <section key={group.id} id={group.id} className="scroll-mt-24">
              <h2 className="border-b border-[#1C3A2E]/15 pb-3 font-display text-3xl">
                {loc(group.title)}
              </h2>
              <ol className="mt-6 space-y-8">
                {rules.map((rule, index) => (
                  <li key={rule.id} className="grid gap-2 md:grid-cols-[4rem_1fr] md:gap-6">
                    <span className="font-display text-2xl text-[#1C3A2E]/35">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl">{loc(rule.title)}</h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#1C2416]/80 md:text-base">
                        {loc(rule.body)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
