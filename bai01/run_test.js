const { execFileSync } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

const lan = Number(process.argv[2] || '0');
const appDir = path.resolve(process.argv[3] || path.join(__dirname, 'todo-vibe'));
const thuMucTest = path.join(__dirname, 'Bai thuc hanh', 'starter', 'kiem_thu');
const outFile = path.join(__dirname, 'test_result.txt');

const tepTest = [];
for (let i = 0; i <= lan; i++) tepTest.push(path.join(thuMucTest, `lan${i}.test.js`));

let out = '';
try {
  out = execFileSync(process.execPath, [
    '--test', '--test-concurrency=1', '--test-reporter=tap',
    ...tepTest,
  ], {
    encoding: 'utf8',
    timeout: 120000,
    env: { ...process.env, TODO_APP_DIR: appDir },
    maxBuffer: 10 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
} catch (e) {
  out = (e.stdout || '') + '\n' + (e.stderr || '');
}

fs.writeFileSync(outFile, out + '\n', 'utf8');
const lines = out.split('\n').filter(l => /^(ok |not ok |# )/.test(l));
console.log(lines.join('\n'));
