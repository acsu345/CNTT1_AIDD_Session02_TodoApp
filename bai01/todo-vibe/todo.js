// App Todo dòng lệnh - theo HOP_DONG.md
// Lần 0: add, list, done | Lần 1: rename | Lần 2: --due | Lần 3: delete
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

class UserError extends Error {}

function cleanTitle(text) {
  const title = (text || '').trim();
  if (title === '') throw new UserError('Tên việc không được rỗng.');
  return title;
}

function parseId(text) {
  if (!/^\d+$/.test(text || '')) throw new UserError(`Số việc không hợp lệ: "${text || ''}".`);
  return Number(text);
}

// Kiểm ngày YYYY-MM-DD có thật không (dùng UTC để không phụ thuộc múi giờ)
function isRealDate(text) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === mo - 1 && date.getUTCDate() === d;
}

function formatLine(task) {
  const box = task.done ? '[x]' : '[ ]';
  const due = task.due ? ` (hạn ${task.due})` : '';
  return `#${task.id} ${box} ${task.title}${due}`;
}

function cmdAdd(args) {
  // Tách --due ra khỏi danh sách tham số
  const words = [...args];
  let due = null;
  const at = words.indexOf('--due');
  if (at !== -1) {
    const dueVal = words[at + 1];
    if (dueVal === undefined) throw new UserError('Thiếu ngày sau --due (dạng YYYY-MM-DD).');
    if (!isRealDate(dueVal)) throw new UserError(`Ngày hạn không hợp lệ: "${dueVal}".`);
    due = dueVal;
    words.splice(at, 2);
  }
  const title = cleanTitle(words.join(' '));
  const data = load();
  const task = { id: data.nextId, title, done: false, due };
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  console.log(`Đã thêm #${task.id}: ${task.title}`);
}

function cmdList() {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  const sorted = [...data.tasks].sort((a, b) => a.id - b.id);
  console.log(sorted.map(formatLine).join('\n'));
}

function cmdDone(args) {
  const id = parseId(args[0]);
  const data = load();
  const task = data.tasks.find(t => t.id === id);
  if (!task) throw new UserError(`Không có việc #${id}.`);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

function cmdRename(args) {
  const id = parseId(args[0]);
  const title = cleanTitle(args.slice(1).join(' '));
  const data = load();
  const task = data.tasks.find(t => t.id === id);
  if (!task) throw new UserError(`Không có việc #${id}.`);
  task.title = title;
  save(data);
  console.log(`Đã đổi tên #${task.id}: ${task.title}`);
}

function cmdDelete(args) {
  const id = parseId(args[0]);
  const data = load();
  const idx = data.tasks.findIndex(t => t.id === id);
  if (idx === -1) throw new UserError(`Không có việc #${id}.`);
  const [task] = data.tasks.splice(idx, 1);
  save(data);
  console.log(`Đã xóa #${task.id}: ${task.title}`);
}

const USAGE = 'Cách dùng: node todo.js add "<tên việc>" [--due YYYY-MM-DD] | list | done <số> | rename <số> "<tên mới>" | delete <số>';

const commands = {
  add: cmdAdd,
  list: cmdList,
  done: cmdDone,
  rename: cmdRename,
  delete: cmdDelete,
};

function main(argv) {
  const [command, ...args] = argv;
  const run = commands[command];
  if (!run) throw new UserError(USAGE);
  run(args);
}

try {
  main(process.argv.slice(2));
} catch (err) {
  if (!(err instanceof UserError)) throw err;
  console.error(err.message);
  process.exit(1);
}
