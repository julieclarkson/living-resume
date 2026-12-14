// Test helpers: temp workspaces, a CLI runner, and a tiny zip writer.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import http from 'node:http';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const CLI = path.join(ROOT, 'cli', 'living-resume.mjs');
export const tmp = (name) => fs.mkdtempSync(path.join(os.tmpdir(), `lr-${name}-`));

export function cli(args, { dir, env = {}, input } = {}) {
  const r = spawnSync(process.execPath, [CLI, ...args], { cwd: dir || os.tmpdir(), input, encoding: 'utf8', timeout: 180_000,
    env: { ...process.env, LIVING_RESUME_STATE_DIR: env.LIVING_RESUME_STATE_DIR || path.join(dir || os.tmpdir(), '.state'), ...(dir ? { LIVING_RESUME_DIR: dir } : {}), ...env } });
  return { code: r.status, out: `${r.stdout}${r.stderr}` };
}

export function workspace(name = 'ws') {
  const dir = path.join(tmp(name), 'resume-home');
  const r = cli(['init', dir, '--name', 'Sam Rivera', '--email', 'sam.rivera@example.com', '--url', 'https://samrivera.example.com'], { dir: path.dirname(dir), env: { LIVING_RESUME_DIR: '' } });
  if (r.code !== 0) throw new Error(r.out);
  return dir;
}

export function zip(entries) {
  const locals = []; const centrals = []; let off = 0;
  for (const [name, content] of Object.entries(entries)) {
    const data = Buffer.from(content); const comp = zlib.deflateRawSync(data); const n = Buffer.from(name);
    const lh = Buffer.alloc(30); lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(8, 8); lh.writeUInt32LE(comp.length, 18); lh.writeUInt32LE(data.length, 22); lh.writeUInt16LE(n.length, 26);
    const ch = Buffer.alloc(46); ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6); ch.writeUInt16LE(8, 10); ch.writeUInt32LE(comp.length, 20); ch.writeUInt32LE(data.length, 24); ch.writeUInt16LE(n.length, 28); ch.writeUInt32LE(off, 42);
    locals.push(lh, n, comp); centrals.push(ch, n); off += 30 + n.length + comp.length;
  }
  const cd = Buffer.concat(centrals); const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(centrals.length / 2, 8); end.writeUInt16LE(centrals.length / 2, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(off, 16);
  return Buffer.concat([...locals, cd, end]);
}

export const hasChrome = async () => !!(await import('../engine/lib/print.mjs')).findChrome();

// Async runner (needed when the test process itself serves a fake job board).
import { spawn } from 'node:child_process';
export function cliAsync(args, { dir, env = {} } = {}) {
  return new Promise((resolve) => {
    const p = spawn(process.execPath, [CLI, ...args], { cwd: dir || os.tmpdir(),
      env: { ...process.env, LIVING_RESUME_STATE_DIR: env.LIVING_RESUME_STATE_DIR || path.join(dir || os.tmpdir(), '.state'), ...(dir ? { LIVING_RESUME_DIR: dir } : {}), ...env } });
    let out = ''; p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (out += d));
    p.on('close', (code) => resolve({ code, out }));
  });
}
