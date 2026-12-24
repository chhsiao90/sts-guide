export const actLabels: Record<number, string> = { 1: '第一層', 2: '第二層', 3: '第三層', 4: '第四層' };
export const kindLabels = { elite: '菁英', boss: 'Boss' } as const;

export const formatActs = (acts: number[]) => (acts.length === 3 ? '各層' : acts.map((a) => actLabels[a]).join('、'));

export const wikiUrl = (page: string) =>
  `https://slaythespire.wiki.gg/wiki/${encodeURIComponent(page.replaceAll(' ', '_'))}`;
