import { httpRequest } from "./http";

export function getDashboardSummary() {
  return httpRequest("/api/dashboard/summary");
}
