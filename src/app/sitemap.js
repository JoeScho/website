import { profile } from '../data/profile';

export default function sitemap() {
  return [
    { url: profile.siteUrl, changeFrequency: 'monthly', priority: 1 },
    { url: `${profile.siteUrl}/cv`, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
