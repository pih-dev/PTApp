#!/usr/bin/env node
// sanity-phone — WhatsApp must address the RIGHT country, whatever was typed.
//
// Why this gate exists (2026-12-10, v2.46.3): the +CC box in the client form wrote a
// GLOBAL default. Elie typed +1 for one Canadian client and every Lebanese booking
// opened WhatsApp on +1 03…, which WhatsApp answers with its "invite by SMS" screen.
// The box is per client now; this pins the formatter and the save path.
//
// Optional: pass a live data.json path to also check every real client's number.

const store = new Map();
globalThis.localStorage = {
  getItem: k => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: k => store.delete(k),
  key: i => [...store.keys()][i] ?? null,
  get length() { return store.size; },
};

const utilsUrl = new URL('../../src/utils.js', import.meta.url).href;
const { formatPhone, phoneWithCountryCode } = await import(utilsUrl);

let failures = 0;
const eq = (got, want, label) => {
  const ok = got === want;
  console.log(`  ${ok ? '✓' : '✗'} ${label}${ok ? '' : ` → got ${got}, want ${want}`}`);
  if (!ok) failures++;
};

console.log('\n[formatPhone] Lebanese local numbers');
eq(formatPhone('03193619'), '9613193619', 'trunk 0 dropped (03 mobile)');
eq(formatPhone(' 03 290 865'), '9613290865', 'spaces and leading blank');
eq(formatPhone('71828296'), '96171828296', '8-digit mobile, no trunk 0');
eq(formatPhone('70 548 753'), '96170548753', 'spaced 70 mobile');
eq(formatPhone('76 432 232‬'), '96176432232', 'invisible bidi mark ignored');

console.log('\n[formatPhone] already international');
eq(formatPhone('+96170000001'), '96170000001', '+961');
eq(formatPhone('0096170000001'), '96170000001', '00961');
eq(formatPhone('96170000001'), '96170000001', '961 without +');
eq(formatPhone('+961 03 193 619'), '9613193619', '+961 with a stray trunk 0');
eq(formatPhone('+1 514 813 2211'), '15148132211', 'Canada');
eq(formatPhone('‪+1 (514) 813‑2211‬'), '15148132211', 'pasted from iOS Contacts');

console.log('\n[the 2026-12-10 trap] a stale global "1" no longer leaks');
localStorage.setItem('ptapp-country-code', '1');
eq(formatPhone('03193619'), '9613193619', '🔴 old key ignored: Lebanese stays Lebanese');
store.clear();

console.log('\n[phoneWithCountryCode] the save path');
eq(phoneWithCountryCode('03193619', '961'), '03193619', 'default code: stored as typed');
eq(phoneWithCountryCode('(514) 813-2211', '1'), '+1 (514) 813-2211', 'other code: written into THIS number');
eq(phoneWithCountryCode('07700 900123', '44'), '+44 7700 900123', 'foreign trunk 0 dropped');
eq(phoneWithCountryCode('+1 514 813 2211', '961'), '+1 514 813 2211', 'already international: untouched');
eq(phoneWithCountryCode('+961 3 193 619', '1'), '+961 3 193 619', 'box ignored when the number has its own +');
eq(phoneWithCountryCode('03193619', ''), '03193619', 'empty box: stored as typed');

const live = process.argv[2];
if (live) {
  const { readFileSync } = await import('node:fs');
  const d = JSON.parse(readFileSync(live, 'utf8'));
  console.log(`\n[live] ${d.clients.length} clients`);
  for (const c of d.clients) {
    const n = formatPhone(c.phone || '');
    // Lebanon: 961 + 7 or 8 digits. Anything else must have been typed with its own +.
    const ok = /^961\d{7,8}$/.test(n) || isIntl(c.phone);
    if (!ok) { failures++; console.log(`  ✗ ${c.name.split(' ')[0]}: ${JSON.stringify(c.phone)} → ${n}`); }
  }
  console.log(`  ${failures ? '' : '✓ every client resolves to a valid number'}`);
}
function isIntl(p) { return /^(\+|00)/.test(String(p).replace(/[​-‏‪-‮⁦-⁩﻿\s()-]/g, '')); }

console.log(failures ? `\n✗ ${failures} failure(s)` : '\n✓ sanity-phone passed');
process.exit(failures ? 1 : 0);
