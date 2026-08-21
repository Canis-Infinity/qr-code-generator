import { downloadUsageEndpoint } from "./config";

export function parseDownloadUsageCount(result: unknown) {
  if (
    typeof result !== "object" ||
    result === null ||
    !("data" in result) ||
    typeof result.data !== "object" ||
    result.data === null ||
    !("count" in result.data) ||
    typeof result.data.count !== "number"
  ) {
    return null;
  }

  return result.data.count;
}

export async function fetchDownloadUsageCount(signal?: AbortSignal) {
  const response = await fetch(downloadUsageEndpoint, { signal });
  if (!response.ok) return null;

  const result: unknown = await response.json();
  return parseDownloadUsageCount(result);
}

export async function postDownloadUsage(itemKey: string) {
  const response = await fetch(downloadUsageEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ itemKey }),
  });
  if (!response.ok) return null;

  const result: unknown = await response.json();
  return parseDownloadUsageCount(result);
}
