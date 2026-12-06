import { execFileSync } from 'node:child_process';
import { chmodSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HOOK = path.join(ROOT, '.githooks', 'pre-commit');

if (!existsSync(path.join(ROOT, '.git'))) {
  console.error('Repositório Git não encontrado. Execute "git init -b main" antes.');
  process.exit(1);
}

if (!existsSync(HOOK)) {
  console.error('Hook não encontrado: .githooks/pre-commit');
  process.exit(1);
}

chmodSync(HOOK, 0o755);
execFileSync('git', ['config', 'core.hooksPath', '.githooks'], { cwd: ROOT, stdio: 'inherit' });
console.log('Hooks instalados: core.hooksPath=.githooks');
