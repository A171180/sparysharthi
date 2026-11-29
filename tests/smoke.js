/* Smoke test (no browser, no network): node tests/smoke.js
   Loads the app scripts with a tiny fake DOM and walks the main flows. */
const fs = require('fs');
const vm = require('vm');
const root = __dirname + '/..';
const load = f => fs.readFileSync(root + '/js/' + f, 'utf8');
const dataset = fs.readFileSync(root + '/data/pesticides.demo.json', 'utf8');

const el = () => ({ innerHTML: '', textContent: '', value: '', dataset: {}, classList: { add() {}, remove() {}, toggle() {} }, querySelector: () => el() });
const els = {};
const sandbox = {
  document: {
    querySelector: s => els[s] || (els[s] = el()),
    querySelectorAll: () => [],
    documentElement: {}
  },
  window: { scrollTo() {} },
  fetch: async () => ({ ok: true, json: async () => JSON.parse(dataset) }),
  console, setTimeout, Promise, JSON, Date, Number, String, Object, Array, Math
};
sandbox.window.document = sandbox.document;
vm.createContext(sandbox);

const test = `
const failures = [];
const ok = (c, m) => { if (!c) failures.push(m); };
DATA = JSON.parse(${JSON.stringify(dataset)});

for (const l of ['pa', 'hi', 'en']) {
  lang = l;
  for (const tb of ['home', 'voice', 'check', 'diary']) { tab = tb; render(); }
}
lang = 'en'; tab = 'voice';

// 1. exact match flow with confirmation -> record + harvest alert
resetFlow();
answer('Wheat'); answer('', 1); answer('Demo Pesticide A');
ok(flow.pend && flow.pend.id === 'demo-a', 'exact name should ask for identity confirmation');
confirmPest(true);
answer('2 acre'); answer('200 ml'); answer(today());
ok(flow.done, 'record should be created after the last answer');
ok(flow.done.pestId === 'demo-a' && flow.done.qty === '200 ml', 'record fields saved');
const a = alertOf(flow.done);
ok(a.lv === 'wait' && a.left === 7, 'wheat + demo-a sprayed today should hold harvest 7 days, got ' + JSON.stringify(a));
ok(entryCard(flow.done).includes('DEMO DATA'), 'record shows demo label');
ok(entryCard({ crop: 'wheat', pestId: 'demo-a', id: 1 }).includes('Unconfirmed'), 'missing fields are marked unconfirmed');

ok(home().includes('class="hero"') && home().includes('class="fld'), 'home shows farmer banner and crop tiles');
ok(entryCard(flow.done).includes('class="cd"'), 'countdown badge shown while waiting');
resetFlow();
ok(voice().includes('cropgrid') && voice().includes('class="dots"'), 'crop picker and step dots shown');

// 2. partial / unknown names are never guessed
ok(findPest('Demo') === null, 'partial name must not match');
ok(findPest('Demo Pesticide') === null, 'partial name must not match');
ok(findPest('Roundup') === null, 'unknown name must not match');
resetFlow();
answer('Rice'); answer('x'); answer('Roundup');
ok(!flow.pend, 'unknown pesticide must not ask to confirm');
ok(flow.log[2].note.includes('not found'), 'not-found note shown');

// 3. identity not confirmed -> no safety info
resetFlow();
answer('Wheat'); answer('x'); answer('Demo Pesticide A'); confirmPest(false);
answer('1 acre'); answer('100 ml'); answer(today());
ok(alertOf(flow.done).lv === 'id', 'unconfirmed identity must give no safety info');

// 4. unverified waiting period -> warning, no number
const c = { crop: 'wheat', pestId: 'demo-c', date: today() };
ok(alertOf(c).lv === 'unk', 'unverified waiting period must warn');
ok(verify(findPest('Demo Pesticide C'), 'wheat').s === 'unverified', 'verify() unverified');

// 5. missing date -> warning
ok(alertOf({ crop: 'wheat', pestId: 'demo-a' }).lv === 'unk', 'missing date must warn');
`;
const code = ['art.js', 'i18n.js', 'logic.js', 'app.js'].map(load).join('\n').replace(/\nboot\(\);\s*$/, '\n') + test + '\nfailures;';
const failures = vm.runInContext(code, sandbox);
if (failures.length) { console.error('FAILED:\n- ' + failures.join('\n- ')); process.exit(1); }
console.log('smoke test passed');
