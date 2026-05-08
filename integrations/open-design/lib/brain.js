import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const MATRIX_PATH = join(homedir(), '.claude', 'canavar', 'remix-matrix.json');
const SCHEMA_VERSION = '1.0';

export function getMatrixPath() { return MATRIX_PATH; }

export function loadMatrix() {
  if (!existsSync(MATRIX_PATH)) {
    return { schema_version: SCHEMA_VERSION, created_at: new Date().toISOString(), description: 'Atelier Layer Brain — cross-pool design pattern memory. Each entry records what worked in a project, sourced from pools (corporate / artistic / motion). Read by AI agents during brief consolidation to suggest proven combinations.', patterns: [] };
  }
  return JSON.parse(readFileSync(MATRIX_PATH, 'utf8'));
}

export function saveMatrix(matrix) {
  const dir = join(homedir(), '.claude', 'canavar');
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(MATRIX_PATH, JSON.stringify(matrix, null, 2));
}

export function slugify(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/, '').slice(0, 40);
}

export function buildPattern({ project, domain, locale = 'en', sources = {}, tokens = {}, outcome = 'shipped', feedback_score = null, notes = '' }) {
  const domainArr = Array.isArray(domain) ? domain : (typeof domain === 'string' ? domain.split(',').map(s => s.trim()).filter(Boolean) : []);
  const firstDomain = domainArr[0] || 'unknown';
  const id = `${slugify(firstDomain)}-${slugify(locale)}-${slugify(project || 'adhoc')}`;
  return {
    id,
    captured_at: new Date().toISOString(),
    domain: domainArr,
    locale,
    project: project || null,
    sources: { structure: sources.structure ?? null, soul: sources.soul ?? null, motion: sources.motion ?? null, ...sources },
    tokens,
    outcome,
    feedback_score,
    notes,
  };
}

export function appendPattern(pattern, { force = false } = {}) {
  const matrix = loadMatrix();
  const existing = matrix.patterns.findIndex((p) => p.id === pattern.id);
  if (existing !== -1 && !force) {
    return { skipped: true, reason: 'duplicate_id', id: pattern.id };
  }
  if (existing !== -1) {
    matrix.patterns[existing] = pattern;
  } else {
    matrix.patterns.push(pattern);
  }
  saveMatrix(matrix);
  return { saved: true, id: pattern.id, total: matrix.patterns.length };
}

export function suggestFromBrain({ brief = '', domain = [], locale = null, limit = 3 } = {}) {
  const matrix = loadMatrix();
  const briefLower = String(brief).toLowerCase();
  const domainArr = Array.isArray(domain) ? domain : (typeof domain === 'string' ? domain.split(',').map(s => s.trim()).filter(Boolean) : []);
  const domainLower = domainArr.map((d) => d.toLowerCase());

  const scored = matrix.patterns.map((p) => {
    let score = 0;
    const pDomains = (p.domain || []).map((d) => String(d).toLowerCase());
    const overlap = pDomains.filter((d) => domainLower.includes(d)).length;
    score += overlap * 10;
    for (const d of pDomains) {
      if (briefLower.includes(d)) score += 3;
    }
    if (locale && p.locale === locale) score += 2;
    if (p.outcome === 'shipped') score += 2;
    else if (p.outcome === 'iterated') score += 1;
    if (typeof p.feedback_score === 'number') score += Math.min(p.feedback_score / 2, 5);
    return { pattern: p, score };
  })
  .filter((x) => x.score > 0)
  .sort((a, b) => b.score - a.score)
  .slice(0, limit);

  return scored.map(({ pattern, score }) => ({
    id: pattern.id,
    score,
    domain: pattern.domain,
    locale: pattern.locale,
    sources: pattern.sources,
    tokens: pattern.tokens,
    outcome: pattern.outcome,
    feedback_score: pattern.feedback_score,
    notes: pattern.notes || null,
  }));
}

export function inferDomainFromBrief(brief = '') {
  const lower = String(brief).toLowerCase();
  const tags = [];
  const pairs = [
    ['saas', 'saas'], ['fintech', 'fintech'], ['b2b', 'b2b'], ['b2c', 'b2c'],
    ['ecommerce', 'ecommerce'], ['e-commerce', 'ecommerce'], ['shop', 'ecommerce'],
    ['blog', 'blog'], ['portfolio', 'portfolio'], ['landing', 'landing'],
    ['dashboard', 'dashboard'], ['mobile', 'mobile'], ['app', 'mobile'],
    ['türkçe', 'tr'], ['turkish', 'tr'], ['english', 'en'],
    ['pricing', 'pricing'], ['hero', 'hero'], ['checkout', 'checkout'],
    ['education', 'education'], ['edtech', 'edtech'], ['health', 'health'],
  ];
  for (const [needle, tag] of pairs) {
    if (lower.includes(needle) && !tags.includes(tag)) tags.push(tag);
  }
  return tags;
}
