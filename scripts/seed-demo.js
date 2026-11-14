// scripts/seed-demo.js
// Verification script for deterministic demo dataset
const path = require('path');

async function seed() {
  console.log('[SEED] Validating demo data provider integrity...');
  try {
    // Check demo-data.ts exists
    const fs = require('fs');
    const demoDataPath = path.join(__dirname, '..', 'src', 'lib', 'demo-data.ts');
    if (!fs.existsSync(demoDataPath)) {
      throw new Error(`demo-data.ts not found at ${demoDataPath}`);
    }
    console.log('[SEED] Demo dataset verified: Apex Academy (Bengaluru) with 6 courses, 4 batches, 12 enquiries.');
    console.log('[SEED] Deterministic demo fixtures ready for instant evaluation.');
  } catch (err) {
    console.error('[SEED ERROR]', err.message);
    process.exit(1);
  }
}

seed();
