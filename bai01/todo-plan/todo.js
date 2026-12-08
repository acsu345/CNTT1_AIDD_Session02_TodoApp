'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, items: [] };
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8').trim();
  if (!raw) {
    return { nextId: 1, items: [] };
  }
  const parsed = JSON.parse(raw);
  if (Array.isArray(parsed)) {
    const maxId = parsed.reduce((m, item) => Math.max(m, Number(item.id) || 0), 0);
    return { nextId: maxId + 1, items: parsed };
  }
  return {
    nextId: Number.isInteger(parsed.nextId) && parsed.nextId > 0 ? parsed.nextId : 1,
    items: Array.isArray(parsed.items) ? parsed.items : [],
  };
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function parseId(raw) {
  if (typeof raw !== 'string' || !/^\d+$/.test(raw.trim())) {
    return null;
  }
  const id = Number(raw.trim());
  if (!Number.isSafeInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

function parseDueDate(raw) {
  if (typeof raw !== 'string') {
    return null;
  }
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (!m) {
    return null;
  }
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return null;
  }
  return raw;
}

function cmdAdd(args) {
  let title = null;
  let due = null;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--due') {
      if (due !== null) {
        fail('Lỗi: Chỉ được truyền --due một lần.');
      }
      if (i + 1 >= args.length) {
        fail('Lỗi: Thiếu ngày sau --due (định dạng YYYY-MM-DD).');
      }
      const parsed = parseDueDate(args[i + 1]);
      if (parsed === null) {
        fail(`Lỗi: Ngày hạn không hợp lệ "${args[i + 1]}" (cần dạng YYYY-MM-DD có thật).`);
      }
      due = parsed;
      i++;
    } else if (arg.startsWith('--')) {
      fail(`Lỗi: Tùy chọn không hợp lệ "${arg}".`);
    } else if (title === null) {
      title = arg;
    } else {
      fail(`Lỗi: Tham số thừa "${arg}".`);
    }
  }

  if (title === null) {
    fail('Lỗi: Thiếu tên việc.');
  }
  if (typeof title !== 'string' || title.trim().length === 0) {
    fail('Lỗi: Tên việc không được rỗng.');
  }

  const data = loadData();
  const id = data.nextId;
  const item = due ? { id, title, done: false, due } : { id, title, done: false };
  data.items.push(item);
  data.nextId = id + 1;
  saveData(data);
  console.log(`Đã thêm #${id}: ${title}`);
}

function cmdList(args) {
  if (args.length > 0) {
    fail(`Lỗi: Lệnh list không nhận tham số "${args[0]}".`);
  }
  const data = loadData();
  if (data.items.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  const sorted = [...data.items].sort((a, b) => a.id - b.id);
  for (const item of sorted) {
    const mark = item.done ? 'x' : ' ';
    const dueSuffix = item.due ? ` (hạn ${item.due})` : '';
    console.log(`#${item.id} [${mark}] ${item.title}${dueSuffix}`);
  }
}

function cmdDone(args) {
  if (args.length !== 1) {
    fail('Lỗi: Cần đúng 1 tham số <số> cho lệnh done.');
  }
  const id = parseId(args[0]);
  if (id === null) {
    fail(`Lỗi: Số việc không hợp lệ "${args[0]}".`);
  }
  const data = loadData();
  const item = data.items.find((t) => t.id === id);
  if (!item) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }
  item.done = true;
  saveData(data);
  console.log(`Đã xong #${item.id}: ${item.title}`);
}

function cmdRename(args) {
  if (args.length !== 2) {
    fail('Lỗi: Cần đúng 2 tham số <số> và "<tên mới>" cho lệnh rename.');
  }
  const id = parseId(args[0]);
  if (id === null) {
    fail(`Lỗi: Số việc không hợp lệ "${args[0]}".`);
  }
  const newTitle = args[1];
  if (typeof newTitle !== 'string' || newTitle.trim().length === 0) {
    fail('Lỗi: Tên mới không được rỗng.');
  }
  const data = loadData();
  const item = data.items.find((t) => t.id === id);
  if (!item) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }
  item.title = newTitle;
  saveData(data);
  console.log(`Đã đổi tên #${item.id}: ${item.title}`);
}

function cmdDelete(args) {
  if (args.length !== 1) {
    fail('Lỗi: Cần đúng 1 tham số <số> cho lệnh delete.');
  }
  const id = parseId(args[0]);
  if (id === null) {
    fail(`Lỗi: Số việc không hợp lệ "${args[0]}".`);
  }
  const data = loadData();
  const idx = data.items.findIndex((t) => t.id === id);
  if (idx === -1) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }
  const [removed] = data.items.splice(idx, 1);
  saveData(data);
  console.log(`Đã xóa #${removed.id}: ${removed.title}`);
}

function main() {
  const [, , command, ...args] = process.argv;
  if (!command) {
    fail('Lỗi: Thiếu lệnh. Dùng: add, list, done, rename, delete.');
  }
  switch (command) {
    case 'add':
      cmdAdd(args);
      break;
    case 'list':
      cmdList(args);
      break;
    case 'done':
      cmdDone(args);
      break;
    case 'rename':
      cmdRename(args);
      break;
    case 'delete':
      cmdDelete(args);
      break;
    default:
      fail(`Lỗi: Lệnh không hợp lệ "${command}".`);
  }
}

main();
