import fs from 'fs';
import crypto from 'crypto';
const F = 'data/db.json';
const seed = { issues: [{ id: 'dec-2026', title: 'December 2026', price: 99, summary: 'Politics, world and tech, explained simply.', live: true }], orders: [] };
export const read = () => fs.existsSync(F) ? JSON.parse(fs.readFileSync(F)) : structuredClone(seed);
export const write = (d) => { fs.mkdirSync('data/files', { recursive: true }); fs.writeFileSync(F, JSON.stringify(d, null, 2)); };
export const sign = (v) => {
  if (!process.env.SECRET) throw new Error('Set SECRET in .env.local');
  return crypto.createHmac('sha256', process.env.SECRET).update(v).digest('hex');
};
