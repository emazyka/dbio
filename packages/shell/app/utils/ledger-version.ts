import type { LedgerEntry } from "@dbio/core";
import profile from "#dbio/profile";
import { ledgerTypeBadge } from "~/utils/format";

export type LedgerInvolvedPerson = {
  name: string;
  role: string;
  icon?: string;
};

export type LedgerVersion = {
  title: string;
  description: string;
  date: string;
  badge: ReturnType<typeof ledgerTypeBadge>;
  authors: Array<{
    name: string;
    description: string;
    avatar: { icon: string };
  }>;
  ui: { container: string };
};

function involvedFromMetadata(entry: LedgerEntry): LedgerInvolvedPerson[] | undefined {
  const involved = entry.metadata?.involved;

  if (!Array.isArray(involved)) {
    return undefined;
  }

  return involved.filter(
    (person): person is LedgerInvolvedPerson =>
      typeof person === "object" &&
      person !== null &&
      typeof person.name === "string" &&
      typeof person.role === "string"
  );
}

function defaultInvolved(entry: LedgerEntry): LedgerInvolvedPerson[] {
  const agentName = profile.agent.name;

  switch (entry.type) {
    case "expectation":
      return [{ name: "You", role: "Expectation", icon: "i-lucide-user" }];
    case "observation":
      return [
        { name: "You", role: "Observation", icon: "i-lucide-user" },
        { name: agentName, role: "Voice agent", icon: "i-lucide-audio-lines" }
      ];
    case "model-update":
      return [
        { name: agentName, role: "Insight engine", icon: "i-lucide-brain-circuit" },
        { name: "You", role: "Model owner", icon: "i-lucide-user" }
      ];
    case "assumption":
      return [
        { name: "You", role: "Assumption", icon: "i-lucide-user" },
        { name: agentName, role: "Local agent", icon: "i-lucide-brain-circuit" }
      ];
    default:
      return [{ name: "You", role: "Participant", icon: "i-lucide-user" }];
  }
}

function toAuthors(entry: LedgerEntry) {
  const involved = involvedFromMetadata(entry) ?? defaultInvolved(entry);

  return involved.map((person) => ({
    name: person.name,
    description: person.role,
    avatar: {
      icon: person.icon ?? "i-lucide-user"
    }
  }));
}

export function buildLedgerVersions(entries: LedgerEntry[]): LedgerVersion[] {
  return entries.map((entry) => ({
    title: entry.title,
    description: entry.note,
    date: entry.at,
    badge: ledgerTypeBadge(entry.type),
    authors: toAuthors(entry),
    ui: { container: "max-w-lg" }
  }));
}
