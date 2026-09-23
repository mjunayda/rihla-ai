import fs from 'fs';

const s = fs.readFileSync('icons/rihla-transparent.svg', 'utf8');

// The original file is already at icons/rihla-transparent.svg
// Let's copy it directly to public/rihla-transparent.svg as well
fs.writeFileSync('public/rihla-transparent.svg', s);
console.log('Copied raw transparent svg to public, bytes:', s.length);
