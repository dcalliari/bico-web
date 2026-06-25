import { NextRequest, NextResponse } from "next/server";

const BACKEND_API_URL =
  process.env.BACKEND_API_URL ?? "http://10.188.188.21:18080";

const PROXY_TIMEOUT_MS = 8_000;

function isPublicBicosList(method: string, targetPath: string): boolean {
  return method === "GET" && targetPath === "api/v1/bicos";
}

async function proxyRequest(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  const targetPath = path.join("/");
  const normalizedBackendApiUrl = BACKEND_API_URL.replace(/\/+$/, "");
  const targetUrl = new URL(`${normalizedBackendApiUrl}/${targetPath}`);

  request.nextUrl.searchParams.forEach((value, key) => {
    targetUrl.searchParams.set(key, value);
  });

  const headers = new Headers();

  for (const [key, value] of request.headers.entries()) {
    const normalizedKey = key.toLowerCase();
    if (
      normalizedKey === "host" ||
      normalizedKey === "connection" ||
      normalizedKey === "cookie"
    ) {
      continue;
    }
    headers.set(key, value);
  }

  if (isPublicBicosList(request.method, targetPath)) {
    headers.delete("cookie");
    headers.delete("authorization");
  }

  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  const body = hasBody ? await request.text() : undefined;

  let backendResponse: Response;
  try {
    backendResponse = await fetch(targetUrl, {
      method: request.method,
      headers,
      body,
      signal: AbortSignal.timeout(PROXY_TIMEOUT_MS),
    });
  } catch {
    return NextResponse.json(
      { message: "Backend indisponível" },
      { status: 502 }
    );
  }

  const responseHeaders = new Headers(backendResponse.headers);
  responseHeaders.delete("access-control-allow-origin");
  responseHeaders.delete("access-control-allow-credentials");

  return new NextResponse(backendResponse.body, {
    status: backendResponse.status,
    headers: responseHeaders,
  });
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
export const OPTIONS = proxyRequest;
