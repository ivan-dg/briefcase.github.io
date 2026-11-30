const legacySlugs: Record<string, string> = {
  sqwabl: 'sqwabl',
  'athlete arcade': 'athlete-arcade',
  'doc ia': 'doc-ia',
  pubs: 'pubs',
  trippster: 'trippster',
  mepet: 'mepet',
  'consultorio virtual': 'consultorio-virtual',
};

export function canonicalLegacySlug(value: string): string | undefined {
  try {
    return legacySlugs[decodeURIComponent(value).toLowerCase()];
  } catch {
    return undefined;
  }
}
