const catalogURL =
  "https://raw.githubusercontent.com/MochiLog/MochiLog/main/device-catalog/catalog.signed.json";
const maxCatalogBytes = 512 * 1024;
const cacheControl = "public, max-age=300, stale-while-revalidate=3600";

function badGateway() {
  return Response.json(
    { error: "Bad Gateway" },
    {
      status: 502,
      headers: { "Cache-Control": "no-store" },
    },
  );
}

export async function mirrorCatalog(request: Request, fetchUpstream = fetch): Promise<Response> {
  const headers = new Headers();
  const validator = request.headers.get("If-None-Match");
  if (validator !== null) headers.set("If-None-Match", validator);

  try {
    const upstream = await fetchUpstream(catalogURL, {
      method: request.method,
      headers,
      redirect: "manual",
      signal: AbortSignal.timeout(10_000),
      cf: { cacheEverything: true, cacheTtl: 300 },
    });
    const responseHeaders = new Headers({ "Cache-Control": cacheControl });
    const etag = upstream.headers.get("ETag");
    if (etag !== null) responseHeaders.set("ETag", etag);

    if (upstream.status === 304) {
      return new Response(null, { status: 304, headers: responseHeaders });
    }

    const length = upstream.headers.get("Content-Length");
    if (
      upstream.status !== 200 ||
      (length !== null && (!/^\d+$/.test(length) || Number(length) > maxCatalogBytes))
    ) {
      await upstream.body?.cancel();
      return badGateway();
    }

    // 署名済みの内容を再シリアライズせず、そのまま配信する。
    responseHeaders.set("Content-Type", "application/json; charset=utf-8");
    return new Response(upstream.body, { headers: responseHeaders });
  } catch {
    return badGateway();
  }
}
