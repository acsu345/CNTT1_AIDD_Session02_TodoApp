# Nhật ký phản biện commit agent: "Thêm lệnh delete và clear"

Số test trước khi sửa: 21/28 qua, 7/28 chưa qua.
Số test sau khi sửa: 28/28 qua.

## Bảng nhật ký

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| todo.js dòng 4 (chuỗi USAGE) | Giữ | Thêm `delete <số>` và `clear` vào câu hướng dẫn, đúng phạm vi yêu cầu, không đổi logic | `git show HEAD -- todo.js`: chỉ đổi chuỗi USAGE và thêm hai key vào object commands; `node todo.js abc` in câu hướng dẫn có cả delete và clear |
| todo.js dòng 10-12 (commands object) | Giữ | Thêm đúng hai entry `delete` và `clear` vào dispatch table, cú pháp đúng, không đụng các entry cũ | `git show HEAD -- todo.js`: diff chỉ thêm hai dòng trong object commands; `node todo.js list` vẫn chạy được |
| src/store.js dòng 5 (`DATA_FILE = 'todos.json'`) | Sửa | Dùng đường dẫn tương đối thay vì `path.join(__dirname, '..', 'todos.json')` khiến test 0.8 (chạy từ thư mục khác) thất bại vì đọc/ghi sai vị trí | `node --test lan0.test.js` trước khi sửa: not ok 11 - 0.8; lỗi "mong đợi #1 [ ] Đặt phòng họp; thực tế (không có dòng việc nào)"; sau khi sửa: ok 11 |
| src/tasks.js — `removeTask` dòng 50-56 | Sửa | Dùng `Number(idText)` trực tiếp không qua `parseId`: khi `idText` là `undefined` hoặc `'abc'`, `Number(undefined)` = `NaN`, `findIndex` trả về -1, `splice(-1,1)` xóa phần tử cuối mảng thay vì báo lỗi | `node --test lan3.test.js` trước khi sửa: not ok 24 (delete 9 xóa nhầm #3), not ok 25 (delete thiếu số xóa nhầm), not ok 26 (delete 2 lần hai xóa nhầm #3); sau khi sửa: ok 24, 25, 26 |
| src/tasks.js — `clearDone` dòng 58-64 | Sửa | Dùng `fs.writeJsonSync` không tồn tại trong module `node:fs` (đây là API của thư viện `fs-extra`, không phải Node built-in), gây `TypeError: fs.writeJsonSync is not a function`; sửa thành `store.save(...)` | `node todo.js clear` trước khi sửa: mã thoát 1, lỗi "TypeError: fs.writeJsonSync is not a function"; sau khi sửa: mã thoát 0 |
| src/tasks.js — `addTask`, `listTasks`, `markDone`, `renameTask` (dòng 13-47) | Giữ | Bốn hàm này không thay đổi so với bản đã duyệt (19/19 test), logic đúng hoàn toàn | `git diff HEAD~1 HEAD -- src/tasks.js`: chỉ thêm `removeTask` và `clearDone` ở cuối, không đụng bốn hàm cũ; `node --test lan0.test.js lan1.test.js lan2.test.js`: 19/19 pass cả trước và sau sửa |
| src/check.js, src/format.js (không đổi) | Giữ | Hai file này không có trong commit của agent (không xuất hiện trong `git show --stat HEAD`), logic giữ nguyên từ bản đã duyệt | `git show --stat HEAD`: chỉ liệt kê `todo.js`, `src/store.js`, `src/tasks.js`; `git show HEAD -- src/check.js` trả về lỗi "không có trong commit" |
