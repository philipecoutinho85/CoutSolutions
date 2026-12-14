import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';

const cookieName = '__Host-cout-journey';
const maxAge = 90 * 86400;
function key() {
  const value = process.env.COUT_JOURNEY_SECRET || '';
  return /^[a-f0-9]{64}$/i.test(value) ? Buffer.from(value, 'hex') : undefined;
}
export function clearJourneyCookie() {
  return `${cookieName}=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0`;
}
export function issueJourneyCookie(email: string) {
  const secret = key();
  if (!secret) return;
  const expires = Date.now() + maxAge * 1000;
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', secret, iv);
  const ciphertext = Buffer.concat([cipher.update(JSON.stringify({ email, expires }), 'utf8'), cipher.final()]);
  const token = Buffer.concat([iv, cipher.getAuthTag(), ciphertext]).toString('base64url');
  return { expires, header: `${cookieName}=${token}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=${maxAge}` };
}
export function journeyEmail(cookie: string) {
  try {
    const secret = key(), token = cookie.split(';').map(v => v.trim()).find(v => v.startsWith(cookieName+'='))?.slice(cookieName.length+1);
    if (!secret || !token || token.length > 2048) return;
    const data = Buffer.from(token,'base64url');
    const decipher = createDecipheriv('aes-256-gcm', secret, data.subarray(0,12));
    decipher.setAuthTag(data.subarray(12,28));
    const value = JSON.parse(Buffer.concat([decipher.update(data.subarray(28)),decipher.final()]).toString('utf8'));
    if (typeof value.email === 'string' && value.expires > Date.now()) return value.email as string;
  } catch { /* Invalid or expired cookie. */ }
}
