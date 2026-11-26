export function trackLead() {
  const w = window as Window & { oaiq?: (...args: unknown[]) => void };
  w.oaiq?.("measure", "lead_created", { type: "customer_action" });
}
