'use server';

import { createHash } from 'node:crypto';
import { headers } from 'next/headers';

// The recipient lives in an env var, not the code, because the repo is public. The form
// only ever posts to this action, so the address never reaches the browser.
const TO = process.env.CONTACT_EMAIL;
const FROM = process.env.CONTACT_FROM ?? 'Website <onboarding@resend.dev>';
const RESEND_KEY = process.env.RESEND_API_KEY;
const REDIS_URL = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

const DAY = 60 * 60 * 24;
const LIMITS = { name: 200, email: 320, message: 5000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const redis = async (command) => {
  const res = await fetch(REDIS_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${REDIS_TOKEN}` },
    body: JSON.stringify(command),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Redis ${res.status}`);
  return (await res.json()).result;
};

// One message per visitor per day. The key is a hash of the IP, so no addresses are stored.
const rateKey = async () => {
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  return `contact:${createHash('sha256').update(ip).digest('hex')}`;
};

const field = (formData, name) => String(formData.get(name) ?? '').trim();

export async function sendMessage(_prev, formData) {
  const values = {
    name: field(formData, 'name'),
    email: field(formData, 'email'),
    message: field(formData, 'message'),
  };

  // Bots fill the hidden field; tell them it worked and do nothing.
  if (field(formData, 'website')) return { status: 'sent', values: {} };

  const errors = {};
  if (!values.name) errors.name = 'Please add your name.';
  if (!EMAIL.test(values.email)) errors.email = 'Please add an email address I can reply to.';
  if (values.message.length < 10) errors.message = 'Please write a little more.';
  for (const [key, max] of Object.entries(LIMITS)) {
    if (values[key].length > max) errors[key] = `Please keep this under ${max} characters.`;
  }
  if (Object.keys(errors).length) return { status: 'invalid', errors, values };

  if (!TO || !RESEND_KEY || !REDIS_URL || !REDIS_TOKEN) {
    console.error('Contact form is not configured');
    return { status: 'error', values };
  }

  const key = await rateKey();
  try {
    // NX only sets the key if it's not there, so a null result means they've already sent one today.
    if ((await redis(['SET', key, '1', 'NX', 'EX', DAY])) === null) return { status: 'limited', values };

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: [values.email],
        subject: `Website inquiry from ${values.name.replace(/[\r\n]+/g, ' ')}`,
        text: `${values.message}\n\n${values.name} <${values.email}>`,
      }),
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return { status: 'sent', values: {} };
  } catch (error) {
    console.error('Contact form failed', error);
    // Free the slot so a failed send doesn't use up their one message.
    await redis(['DEL', key]).catch(() => {});
    return { status: 'error', values };
  }
}
