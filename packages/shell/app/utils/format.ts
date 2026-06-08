export function ledgerTypeColor(
  type: string
): "primary" | "info" | "warning" | "neutral" {
  switch (type) {
    case "expectation":
      return "warning";
    case "observation":
      return "info";
    case "model-update":
      return "primary";
    default:
      return "neutral";
  }
}

export function formatContextDate(iso?: string): string {
  if (!iso) {
    return "";
  }

  try {
    return new Intl.DateTimeFormat("en", {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function ledgerTypeBadge(type: string) {
  return {
    label: type,
    color: ledgerTypeColor(type),
    variant: "subtle" as const
  };
}
