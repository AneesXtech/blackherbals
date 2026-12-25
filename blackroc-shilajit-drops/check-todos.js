const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'drops-page-v2.html');
const content = fs.readFileSync(file, 'utf8');
const matches = content.match(/\[\[TODO[^\]]*\]\]/g) || [];

if (matches.length > 0) {
  console.error(`FAIL: Found ${matches.length} unresolved TODO placeholder(s) in drops-page-v2.html:`);
  [...new Set(matches)].forEach((m) => console.error('  -', m));
  process.exit(1);
}

console.log('PASS: No [[TODO]] placeholders remaining in drops-page-v2.html');
