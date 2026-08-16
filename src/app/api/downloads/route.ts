const backendApiBaseUrl =
  process.env.BACKEND_API_BASE_URL?.replace(/\/$/, "") ??
  "https://api.iistw.com";
const downloadUsageEndpoint = `${backendApiBaseUrl}/api/qr-code-generator/downloads`;

async function proxyDownloadUsage(requestInit?: RequestInit) {
  const response = await fetch(downloadUsageEndpoint, {
    ...requestInit,
    cache: "no-store",
  });
  const body = await response.text();

  return new Response(body, {
    status: response.status,
    headers: {
      "Content-Type": response.headers.get("Content-Type") ?? "application/json",
    },
  });
}

export async function GET() {
  return proxyDownloadUsage();
}

export async function POST(request: Request) {
  return proxyDownloadUsage({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: await request.text(),
  });
}
