#!/usr/bin/env node
/**
 * Copy dataconnect-generated folder to lib after build
 * This is necessary because the generated SDK is not compiled by TypeScript
 */
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, 'src', 'dataconnect-generated');
const dest = path.join(__dirname, 'lib', 'dataconnect-generated');

try {
  // Ensure lib directory exists
  if (!fs.existsSync(path.join(__dirname, 'lib'))) {
    fs.mkdirSync(path.join(__dirname, 'lib'), { recursive: true });
  }

  // Copy the dataconnect-generated folder
  fs.cpSync(src, dest, { recursive: true });
  console.log('✓ Copied dataconnect-generated to lib/');
} catch (error) {
  console.error('Failed to copy dataconnect-generated:', error.message);
  process.exit(1);
}
