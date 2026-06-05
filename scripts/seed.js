const fs = require('fs');
const path = require('path');

const seedFile = path.join(__dirname, '..', 'data', 'seed.json');
const applicationsFile = path.join(__dirname, '..', 'data', 'applications.json');

const seed = JSON.parse(fs.readFileSync(seedFile, 'utf-8'));
fs.writeFileSync(applicationsFile, JSON.stringify(seed, null, 2), 'utf-8');

console.log(`Seeded ${seed.length} applications to data/applications.json`);
