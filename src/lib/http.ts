export function json(data: unknown, status = 200): Response {
  return Response.json(data, { status });
}

export function sameOrigin(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (!site) return true;
  return site === "same-origin" || site === "none";
}
