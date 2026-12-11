export const slugify = (n = '', id) => (String(n).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'business') + '-' + id;
export const idFromSlug = (s) => parseInt(String(s).split('-').pop()) || 0;
export const url = (w = '') => (/^https?:\/\//i.test(w) ? w : 'https://' + w);
