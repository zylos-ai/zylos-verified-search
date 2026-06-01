#!/usr/bin/env node
/**
 * Post-install hook for zylos-verified-search
 *
 * Called by Claude after CLI installation (zylos add --json).
 * CLI handles: download, npm install, manifest, registration.
 * Claude handles: config collection, this hook.
 *
 * This hook handles component-specific setup:
 * - Create data directory
 * - Create default config.json
 *
 * No secrets required — this capability component uses the agent's
 * existing WebSearch/WebFetch tools for search operations.
 */

import fs from 'fs';
import path from 'path';

const HOME = process.env.HOME;
const DATA_DIR = path.join(HOME, 'zylos/components/verified-search');

const INITIAL_CONFIG = {
  enabled: true,
  playwright_fallback: true
};

console.log('[post-install] Running verified-search setup...\n');

// 1. Create data directory
console.log('Creating data directory...');
fs.mkdirSync(DATA_DIR, { recursive: true });
console.log('  - ' + DATA_DIR);

// 2. Create default config if not exists
const configPath = path.join(DATA_DIR, 'config.json');
if (!fs.existsSync(configPath)) {
  console.log('\nCreating default config.json...');
  fs.writeFileSync(configPath, JSON.stringify(INITIAL_CONFIG, null, 2));
  console.log('  - config.json created');
} else {
  console.log('\nConfig already exists, skipping.');
}

console.log('\n[post-install] Complete!');
