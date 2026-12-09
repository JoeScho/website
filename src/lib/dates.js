const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const parse = (ym) => {
  const [year, month] = ym.split('-').map(Number);
  return { year, month };
};

export const formatMonth = (ym) => {
  if (!ym) return 'Present';
  const { year, month } = parse(ym);
  return `${MONTHS[month - 1]} ${year}`;
};

export const formatRange = (start, end) => `${formatMonth(start)} – ${formatMonth(end)}`;

// Only for finished roles, so the static build never shows a stale "present" duration.
export const formatDuration = (start, end) => {
  if (!end) return null;
  const a = parse(start);
  const b = parse(end);
  const months = (b.year - a.year) * 12 + (b.month - a.month);
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [];
  if (years) parts.push(`${years} yr${years > 1 ? 's' : ''}`);
  if (rest) parts.push(`${rest} mo${rest > 1 ? 's' : ''}`);
  return parts.join(' ') || '1 mo';
};
