/** Prefix a site path with the configured base: `url('events/')` → `/sts-guide/events/`. */
export function url(path = ''): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
