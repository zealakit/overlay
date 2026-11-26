/** A11y gate: only critical/serious violations block; documented exceptions are waived. */
export function blockingViolations(violations, exceptions = []) {
  return violations
    .filter((violation) => violation.impact === "critical" || violation.impact === "serious")
    .filter((violation) => !exceptions.some((exception) => exception.id === violation.id))
    .map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      nodes: (violation.nodes ?? []).map((node) => node.html).slice(0, 3),
    }));
}
