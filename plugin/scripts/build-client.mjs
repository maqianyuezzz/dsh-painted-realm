/*
 * DSH 画境 / Painted Realm (dsh-painted-realm)
 * Copyright (c) 2026 DSH 画境 Contributors
 * SPDX-License-Identifier: MIT
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const themeDataPath = resolve(__dirname, '../lib/theme-data.json');
const pkgPath = resolve(__dirname, '../package.json');
const clientSrcPath = resolve(__dirname, '../src/client.js');
const clientOutPath = resolve(__dirname, '../lib/client.js');

const themeDataJson = readFileSync(themeDataPath, 'utf8');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
const assetVersion = String(pkg.version || '1.0.0');
const clientSrc = readFileSync(clientSrcPath, 'utf8');

if (!clientSrc.includes('__THEME_DATA_PLACEHOLDER__')) {
  throw new Error('Missing __THEME_DATA_PLACEHOLDER__ in src/client.js');
}
if (!clientSrc.includes('__ASSET_VERSION_PLACEHOLDER__')) {
  throw new Error('Missing __ASSET_VERSION_PLACEHOLDER__ in src/client.js');
}

const bundled = clientSrc
  .replace('__THEME_DATA_PLACEHOLDER__', themeDataJson.trim())
  .replace('__ASSET_VERSION_PLACEHOLDER__', JSON.stringify(assetVersion));
writeFileSync(clientOutPath, bundled, 'utf8');
console.log(`Built single-file client bundle -> ${clientOutPath} (${bundled.length} bytes)`);
