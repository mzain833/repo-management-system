const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const sourceDir = process.cwd();
const tempBase = 'C:\\Users\\dell\\AppData\\Local\\Temp\\opencode';
if (!fs.existsSync(tempBase)) {
  fs.mkdirSync(tempBase, { recursive: true });
}
const targetDir = path.join(tempBase, 'impact-clean-' + Date.now());
const outputZip = path.join(sourceDir, 'impact-project-clean.zip');

console.log('Source:', sourceDir);
console.log('Temp target:', targetDir);
console.log('Output zip:', outputZip);

function shouldExclude(name, relativePath) {
  const lower = name.toLowerCase();
  if (lower === 'node_modules') return true;
  if (lower === '.git') return true;
  if (lower.startsWith('.env')) return true;
  if (lower === 'impact-project-clean.zip') return true;
  return false;
}

function copyRecursive(src, dest, relPath = '') {
  const entries = fs.readdirSync(src, { withFileTypes: true });
  fs.mkdirSync(dest, { recursive: true });

  for (const entry of entries) {
    const name = entry.name;
    const currentRel = path.join(relPath, name);
    
    if (shouldExclude(name, currentRel)) {
      console.log('Skipping:', currentRel);
      continue;
    }

    const srcPath = path.join(src, name);
    const destPath = path.join(dest, name);

    if (entry.isDirectory()) {
      copyRecursive(srcPath, destPath, currentRel);
    } else if (entry.isFile()) {
      try {
        fs.copyFileSync(srcPath, destPath);
      } catch (err) {
        console.error(`Failed to copy ${srcPath}:`, err.message);
      }
    }
  }
}

console.log('Copying files (excluding node_modules, .env*, .git)...');
copyRecursive(sourceDir, targetDir);

console.log('Creating zip archive...');
if (fs.existsSync(outputZip)) {
  fs.unlinkSync(outputZip);
}

const psCommand = `Compress-Archive -Path "${targetDir}\\*" -DestinationPath "${outputZip}" -Force`;
execSync(`powershell -Command "${psCommand}"`, { stdio: 'inherit' });

console.log('Zip created successfully at:', outputZip);
