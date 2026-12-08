# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: ...
- Lớp: ...
- Bản Claude Code (`claude --version`): Kiro AI (thay thế Claude Code CLI)
- Chế độ đã dùng: Manual (Autopilot với Kiro IDE)
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Agent dùng `process.exitCode = 1` thay vì `process.exit(1)` khiến `add "   "` trả về mã thoát 0 trên Windows | `node todo.js add "   " & echo EXIT:%ERRORLEVEL%` → EXIT:0 (sai, phải là 1); sau khi sửa: `node ../Bai thuc hanh/starter/kiem_thu/chay.js 0` → # tests 8, # pass 8, # fail 0 | Sửa: đổi `process.exitCode = 1` thành `process.exit(1)` |
| 1 | Không thấy chỗ hỏng | `node ../Bai thuc hanh/starter/kiem_thu/chay.js 1` với `TODO_APP_DIR` → # tests 4, # pass 4, # fail 0 | Giữ |
| 2 | Không thấy chỗ hỏng | `node ../Bai thuc hanh/starter/kiem_thu/chay.js 2` với `TODO_APP_DIR` → # tests 7, # pass 7, # fail 0 | Giữ |
| 3 | Không thấy chỗ hỏng | `node ../Bai thuc hanh/starter/kiem_thu/chay.js 3` với `TODO_APP_DIR` → # tests 6, # pass 6, # fail 0 | Giữ |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 tệp (todo.js) | 7 / 8 | 8 / 8 | 2 | 0 |
| 1 | 1 tệp (todo.js) | 4 / 4 | 4 / 4 | 1 | 0 |
| 2 | 1 tệp (todo.js) | 7 / 7 | 7 / 7 | 1 | 0 |
| 3 | 1 tệp (todo.js) | 6 / 6 | 6 / 6 | 1 | 0 |
