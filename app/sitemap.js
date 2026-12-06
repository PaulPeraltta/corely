const base = 'https://corelystudio.com';

export default function sitemap() {
  return [
    { url: base, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/privacidad`, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
