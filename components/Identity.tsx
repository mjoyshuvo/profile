import { Compass } from "lucide-react";
import { pillars } from "@/content/identity";
import { skillIcons } from "./SkillIcons";
import { IdentityStack } from "./IdentityStack";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

/**
 * The three disciplines as a stack of layers: the backend at the base, the
 * data pipelines on it, and the AI work on top — which is how the work
 * actually depends on itself. The selected layer's full statement shows
 * beside the stack. Everything is rendered here, on the server; IdentityStack
 * only decides which panel shows.
 */
// Each bar is the time since that discipline started, as a share of the
// longest one, so the base layer is always full. Worked out once, when the
// page is built.
const builtAt = Date.now();
const spans = pillars.map((p) => builtAt - Date.parse(p.since));
const longest = Math.max(...spans);

export function Identity() {

  // Pillars are listed Backend → Data → AI; the stack draws them top-down.
  const layers = pillars
    .map(({ eyebrow, icon: Icon, title, body, tags, since, places, tools }, i) => ({
      key: eyebrow.toLowerCase().replace(/[^a-z]+/g, "-"),
      label: `Layer ${i + 1}`,
      eyebrow,
      since: since.slice(0, 4),
      places,
      share: Math.max(spans[i] / longest, 0.06),
      tools: tools.map((name) => {
        const Tool = skillIcons[name];
        return {
          name,
          icon: Tool ? <Tool className="h-4 w-4" aria-hidden="true" /> : null,
        };
      }),
      icon: <Icon className="h-5 w-5" aria-hidden="true" />,
      panel: (
        <div className="flex flex-col gap-4">
          <p className="font-display text-[0.6875rem] font-semibold tracking-[0.14em] text-teal uppercase">
            Layer {i + 1} · {eyebrow}
          </p>
          <h3 className="font-display text-2xl leading-tight font-extrabold tracking-[-0.035em] text-balance sm:text-[2.25rem]">
            {title}
          </h3>
          <p className="max-w-[64ch] text-[0.9375rem] leading-relaxed text-ink-soft sm:text-base">
            {body}
          </p>
          <ul className="flex flex-wrap gap-2 pt-1">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-teal-wash px-3.5 py-1.5 font-display text-[0.8125rem] font-medium text-teal-strong"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      ),
    }))
    .reverse();

  return (
    <Section
      id="identity"
      title="Engineering identity"
      icon={<Compass className="h-6 w-6" />}
    >
      <Reveal>
        <IdentityStack layers={layers} initial={layers[1]?.key ?? layers[0].key} />
      </Reveal>
    </Section>
  );
}
