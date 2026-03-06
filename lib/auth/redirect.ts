export function normalizeNextPath(nextPath?: string) {
  if (!nextPath || !nextPath.startsWith("/") || nextPath.startsWith("//")) {
    return "/dashboard";
  }

  return nextPath;
}

export function buildLoginPath(nextPath: string = "/dashboard") {
  return `/login?next=${encodeURIComponent(normalizeNextPath(nextPath))}`;
}
