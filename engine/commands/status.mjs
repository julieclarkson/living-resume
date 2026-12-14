// status: what's queued, what's public, what was published.
import fs from 'node:fs';
import path from 'node:path';
import { P, ROOT, readJSON, loadLedger, loadSettings, allItems, shows, requireWorkspace } from '../lib/util.mjs';
import { lastArchive } from '../lib/history.mjs';

requireWorkspace();
const S = loadSettings(); const L = loadLedger();
const line = (s = '') => console.log(s);
line(`WORKSPACE  ${ROOT}`);

line('\nQUEUE');
const props = fs.existsSync(P('proposals')) ? fs.readdirSync(P('proposals')).filter((f) => f.endsWith('.json')).map((f) => readJSON(P('proposals', f), {})) : [];
const count = (s) => props.filter((p) => p.status === s).length;
line(`  waiting for review: ${count('proposed')} · incubating (later): ${count('later')} · approved: ${count('approved') + count('edited')} · rejected: ${count('rejected')}`);

const inboxDir = P('inbox');
const inbox = fs.existsSync(inboxDir) ? fs.readdirSync(inboxDir).filter((f) => f.endsWith('.json')).map((f) => readJSON(P('inbox', f), {})) : [];
line(`  inbox: ${inbox.filter((x) => x.status === 'new').length} new · ${inbox.filter((x) => x.status === 'assessed').length} assessed · ${inbox.filter((x) => x.status === 'skipped').length} skipped`);
const roleFiles = fs.existsSync(P('resume', 'roles')) ? fs.readdirSync(P('resume', 'roles')).filter((f) => f.endsWith('.json')) : [];
line(`  role profiles: ${roleFiles.length ? roleFiles.map((f) => f.replace(/\.json$/, '')).join(', ') : 'none yet'}`);

line('\nPUBLIC (how many lines on each surface; full wording in dist/public-report.md)');
const items = allItems(L);
for (const s of ['web', 'pdf', 'linkedin', 'json']) line(`  ${s.padEnd(9)} ${items.filter((i) => shows(i, s)).length} lines`);
line(`  private, application-only, or unverified: ${items.filter((i) => !(i.visibility === 'public' && i.status === 'verified')).length} lines (never published)`);

line('\nHISTORY');
const last = lastArchive();
line(last ? `  last publish: ${path.basename(last)} (archive/${path.basename(last)}/)` : '  not published yet');
if (fs.existsSync(P('CHANGELOG.md'))) line('  ' + fs.readFileSync(P('CHANGELOG.md'), 'utf8').split('\n').filter((l) => l.startsWith('- ')).slice(0, 3).join('\n  '));

line('\nForget something everywhere: tell your AI tool "forget <item>" (it sets the item private, rebuilds, and the next publish removes it).');
