// Accent per employer, used for timeline markers and labels.
const accents = {
  YLD: { text: 'text-sea', bg: 'bg-sea' },
  Dunelm: { text: 'text-clay', bg: 'bg-clay' },
  IBM: { text: 'text-slate', bg: 'bg-slate' },
};

export const companyAccent = (company) => accents[company] ?? { text: 'text-ink', bg: 'bg-ink' };
