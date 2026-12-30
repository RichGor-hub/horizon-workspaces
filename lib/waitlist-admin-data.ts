export const WAITLIST_STATUSES = ["pending", "contacted", "converted", "unsubscribed"] as const;
export type WaitlistStatus = (typeof WAITLIST_STATUSES)[number];
export type WaitlistStatusFilter = WaitlistStatus | "all";

export function isWaitlistStatus(value: unknown): value is WaitlistStatus {
  return typeof value === "string" && WAITLIST_STATUSES.includes(value as WaitlistStatus);
}

export function getWaitlistFilters(url: URL): {
  where: string;
  values: string[];
  status: WaitlistStatusFilter;
  query: string;
} {
  const rawStatus = url.searchParams.get("status") ?? "all";
  const status: WaitlistStatusFilter = rawStatus === "all" || isWaitlistStatus(rawStatus) ? rawStatus : "all";
  const query = (url.searchParams.get("q") ?? "").trim().slice(0, 120);
  const conditions: string[] = [];
  const values: string[] = [];

  if (status !== "all") {
    values.push(status);
    conditions.push(`status = $${values.length}`);
  }

  if (query) {
    values.push(`%${query}%`);
    const parameter = `$${values.length}`;
    conditions.push(`(
      COALESCE(name, '') ILIKE ${parameter}
      OR email ILIKE ${parameter}
      OR phone ILIKE ${parameter}
      OR location ILIKE ${parameter}
      OR country ILIKE ${parameter}
      OR COALESCE(intended_use, '') ILIKE ${parameter}
    )`);
  }

  return {
    where: conditions.length ? `WHERE ${conditions.join(" AND ")}` : "",
    values,
    status,
    query
  };
}
