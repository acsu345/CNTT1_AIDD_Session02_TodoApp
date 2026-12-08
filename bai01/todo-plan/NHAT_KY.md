# Nhật ký chỗ hỏng: app Todo làm ở chế độ lập kế hoạch (Plan mode)

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Nguyễn Hoàng Phúc
- Lớp: CNTT1
- Bản Claude Code (`claude --version`): Antigravity AI (thay thế Claude Code CLI)
- Chế độ đã dùng: Plan mode (lập kế hoạch đối chiếu HOP_DONG.md trước khi sửa mã)
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi sửa mã: (1) dùng `path.join(__dirname, 'todos.json')` để chạy từ thư mục khác vẫn đúng; (2) từ chối tên rỗng và chỉ có khoảng trắng bằng `trim().length === 0`; (3) dùng `process.exit(1)` thay vì `exitCode`; (4) lưu `nextId` riêng và kiểm tra chặt `<số>` nguyên dương. | `node "../Bai thuc hanh/starter/kiem_thu/chay.js" 0` → `# tests 8`, `# pass 8`, `# fail 0`; `node todo.js done 9` → `Lỗi: Không tìm thấy việc #9.`, `EXIT:1` | Giữ |
| 1 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi sửa mã: (1) tái sử dụng `parseId` kiểm tra số nguyên dương; (2) từ chối tên mới rỗng hoặc chỉ có khoảng trắng; (3) chỉ cập nhật `item.title`, giữ nguyên `id` và `done`; (4) không đụng logic các lệnh `add`, `list`, `done` cũ. | `node "../Bai thuc hanh/starter/kiem_thu/chay.js" 1` → `# tests 12`, `# pass 12`, `# fail 0`; thử tay `rename 1` và `rename 2` giữ nguyên `[ ]` và `[x]` | Giữ |
| 2 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi sửa mã: (1) kiểm tra ngày bằng regex `YYYY-MM-DD` kết hợp `Date.UTC` và giữ nguyên chuỗi ngày khi lưu/in để không lệch ngày ở múi giờ Việt Nam, UTC, New York; (2) từ chối ngày không có thật (`2026-02-30`, `2026-13-01`), sai định dạng và `--due` thiếu giá trị; (3) `done` và `rename` giữ nguyên `due`. | `node "../Bai thuc hanh/starter/kiem_thu/chay.js" 2` → `# tests 19`, `# pass 19`, `# fail 0`; `node todo.js add "Họp thử" --due 2026-02-30` → mã thoát 1; `node todo.js list` → `#1 [ ] Đặt phòng họp (hạn 2026-12-10)` | Giữ |
| 3 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi sửa mã: (1) dùng `parseId` kiểm tra đúng 1 tham số số nguyên dương, từ chối khi thiếu số, số sai dạng hoặc không tồn tại (`idx === -1` trả mã thoát 1, không `splice(-1, 1)`); (2) giữ nguyên số của các việc còn lại; (3) nhờ `nextId` lưu trong `todos.json` từ Lần 0 nên xóa việc cuối vẫn không dùng lại số cũ khi `add` thêm. | `node "../Bai thuc hanh/starter/kiem_thu/chay.js" 3` → `# tests 25`, `# pass 25`, `# fail 0`; `node todo.js delete 9` → `EXIT_DEL9:1`; `node todo.js delete` → `EXIT_DEL_EMPTY:1`; xóa `#3` rồi `add "Việc 4"` → `#4 [ ] Việc 4` | Giữ |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 2 tệp (todo.js, NHAT_KY.md) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | 2 tệp (todo.js, NHAT_KY.md) | 4 / 4 (tổng 12/12) | 4 / 4 (tổng 12/12) | 1 | 0 |
| 2 | 2 tệp (todo.js, NHAT_KY.md) | 7 / 7 (tổng 19/19) | 7 / 7 (tổng 19/19) | 1 | 0 |
| 3 | 2 tệp (todo.js, NHAT_KY.md) | 6 / 6 (tổng 25/25) | 6 / 6 (tổng 25/25) | 1 | 0 |
