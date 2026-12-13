import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PROGRAMS_DIR = path.join(ROOT, 'programs');

const programs = [];
const certificates = [];

if (fs.existsSync(PROGRAMS_DIR)) {
  const entries = fs.readdirSync(PROGRAMS_DIR, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const programId = entry.name;
    const programDir = path.join(PROGRAMS_DIR, programId);
    const metaPath = path.join(programDir, 'program.json');

    let program = {
      id: programId,
      name: programId,
      description: '',
      defaultTemplateId: '',
      createdAt: '',
      updatedAt: '',
    };

    if (fs.existsSync(metaPath)) {
      try {
        program = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
      } catch (err) {
        console.warn(`Skipping invalid program.json in ${programId}:`, err);
      }
    }
    programs.push(program);

    const files = fs.readdirSync(programDir, { withFileTypes: true });
    for (const file of files) {
      if (!file.isFile() || !file.name.endsWith('.txt')) continue;
      const certPath = path.join(programDir, file.name);
      try {
        const cert = JSON.parse(fs.readFileSync(certPath, 'utf8'));
        if (cert.status === 'signed') {
          certificates.push({
            ...cert,
            filePath: `programs/${programId}/${file.name}`,
          });
        }
      } catch (err) {
        console.warn(`Skipping invalid certificate ${programId}/${file.name}:`, err);
      }
    }
  }
}

programs.sort((a, b) => a.name.localeCompare(b.name));
certificates.sort((a, b) =>
  (b.signedAt || b.issuedAt || '').localeCompare(a.signedAt || a.issuedAt || ''),
);

const index = {
  generatedAt: new Date().toISOString(),
  programs,
  certificates,
};

fs.writeFileSync(path.join(ROOT, 'signed-index.json'), `${JSON.stringify(index, null, 2)}\n`);
console.log(
  `Built signed-index.json with ${programs.length} program(s) and ${certificates.length} signed certificate(s).`,
);
