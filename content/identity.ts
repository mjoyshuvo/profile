import type { LucideIcon } from "lucide-react";
import { Database, Server, Sparkles } from "lucide-react";

export type Pillar = {
  /** Small uppercase label above the heading. */
  eyebrow: string;
  /**
   * The glyph for the discipline. Lives here with the copy, not in the
   * component, so a pillar carries its own mark — the same way a project
   * carries its own metric.
   */
  icon: LucideIcon;
  /** Rendered as the <h3>. */
  title: string;
  body: string;
  /** The tools the body names, as chips under it. Only ones the body names. */
  tags: string[];
  /**
   * When this discipline started, as an ISO date. Must match the start of a
   * role in content/experience.ts where the work is described; the slab shows
   * the year and draws a bar of the time since.
   */
  since: string;
  /** Where the work was done, oldest first: employers or clients by name. */
  places: string[];
  /**
   * Three skills drawn as icons on the slab's right edge. Each must be a key of
   * `skillIcons` (components/SkillIcons.tsx), so the glyph matches the skills
   * board, and must not repeat a pillar's own icon. Phones show the first two,
   * so put the most telling one first.
   */
  tools: string[];
};

/**
 * One pillar per discipline named in `profile.disciplines`, in the same order,
 * so this section expands the ruled list under the hero portrait rather than
 * introducing a second taxonomy of the same work.
 *
 * Descriptive, not aphoristic. Each body says what the work actually is —
 * the technologies, the layer, the scale. No closing one-liners.
 *
 * These three are parallel, not ranked. They used to carry 01/02/03 numerals,
 * which said otherwise; the icon says what the discipline is instead.
 */
export const pillars: Pillar[] = [
  {
    eyebrow: "Backend",
    icon: Server,
    title: "Backend services and the data models behind them",
    body: "REST APIs and microservices in Python — Django, Django REST Framework, FastAPI and Flask — with the data model designed before the endpoints. Multi-tenant architecture where the tenancy boundary is enforced in one place, single sign-on across services with Keycloak, Redis caching on measured hot paths, Celery and CeleryBeat for work that should never block a request, and Docker-based deployment. Most of the performance work has been query profiling and rewriting rather than adding capacity.",
    tags: ["Django", "Django REST Framework", "FastAPI", "Flask", "Keycloak", "Redis", "Celery", "Docker"],
    since: "2016-08-01",
    places: ["InfoSapex", "ADN", "Ferdia"],
    tools: ["FastAPI", "Redis", "Keycloak"],
  },
  {
    eyebrow: "Data engineering",
    icon: Database,
    title: "Data pipelines that publish timeseries and forecasts",
    body: "200+ production pipelines behind Veyt's market intelligence, producing the timeseries, timeseries groups and forecast curves the platform sells across carbon, guarantees of origin, power purchase agreements and renewable fuels. An ingestion layer reaching dozens of external registries and APIs, Python ETL over sources with their own schedules and failure modes, Prefect orchestration, schema design for timeseries at volume, monitoring that surfaces a failed run before a customer does, multiprocessing work that took 50% off the slowest jobs, and query and index rewrites that took one core lookup from 99.4 ms to 0.193 ms.",
    tags: ["Python ETL", "Prefect", "Timeseries schemas", "Multiprocessing", "Query and index tuning"],
    since: "2022-11-01",
    places: ["Veyt"],
    tools: ["Prefect", "ETL", "Pandas"],
  },
  {
    eyebrow: "AI",
    icon: Sparkles,
    title: "MCP tools and agent workflows on live systems",
    body: "MCP servers that give agents authenticated, typed access to internal systems, so an agent reads the actual state instead of inferring it. Agentic workflows built on top of those tools for recurring engineering tasks, a production auto-fix agent hardened until most of its repairs land unattended, LLM API integration inside existing Python services, and teaching Cefalo teams to use agentic tools like Claude properly — including where the approach does not pay.",
    tags: ["MCP servers", "Agentic workflows", "Auto-fix agent", "LLM APIs", "Claude"],
    since: "2026-01-01",
    places: ["Cefalo", "Veyt"],
    tools: ["MCP", "LLM Integration", "Claude Code"],
  },
];
