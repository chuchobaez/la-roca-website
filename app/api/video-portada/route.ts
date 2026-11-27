const clipBrasas = "https://videos.pexels.com/video-files/16834816/16834816-uhd_3840_2160_30fps.mp4";

export async function GET(solicitud: Request) {
  try {
    const origen = await fetch(clipBrasas, {
      signal: AbortSignal.any([solicitud.signal, AbortSignal.timeout(120_000)]),
    });
    if (!origen.ok || !origen.body || !origen.headers.get("content-type")?.startsWith("video/")) {
      return new Response(null, { status: 502 });
    }
    return new Response(origen.body, {
      headers: {
        "Content-Type": "video/mp4",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch {
    return new Response(null, { status: 502 });
  }
}
