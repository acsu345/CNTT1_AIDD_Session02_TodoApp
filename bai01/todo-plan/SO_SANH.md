# So sánh Vibe coding (`todo-vibe`) và Plan mode (`todo-plan`)

Số liệu tổng hợp từ `NHAT_KY.md` của hai repo và lệnh `node "Bai thuc hanh\kiem_tra.mjs" so-sanh todo-vibe todo-plan`:

| Tiêu chí (đo được) | Lấy từ | Vibe coding (`todo-vibe`) | Plan mode (`todo-plan`) |
|---|---|---|---|
| Số chỗ hỏng | Số dòng Sửa và Quay lui trong nhật ký | 1 | 0 |
| Số lần quay lui | Bảng số liệu | 0 | 0 |
| Số tệp bị đổi, cộng bốn lần | `kiem_tra.mjs so-sanh` | 4 (mỗi lần 1 tệp `todo.js`; `NHAT_KY.md` commit riêng sau Lần 3) | 8 (mỗi lần 2 tệp `todo.js` và `NHAT_KY.md`; riêng mã nguồn là 4) |
| Số test qua ngay sau khi agent xong, từng lần | Bảng số liệu | Lần 0: 7/8; Lần 1: 4/4; Lần 2: 7/7; Lần 3: 6/6 | Lần 0: 8/8; Lần 1: 4/4 (12/12); Lần 2: 7/7 (19/19); Lần 3: 6/6 (25/25) |
| Số lượt gửi cho agent | Bảng số liệu | 5 (2 + 1 + 1 + 1) | 4 (1 + 1 + 1 + 1) |

## Kết luận

1. Ở lần thực hành này, chế độ lập kế hoạch giúp giảm số chỗ hỏng từ 1 xuống 0 và giữ số lần quay lui ở mức 0 cho cả hai cách làm.
2. Nhờ rà soát kế hoạch với `HOP_DONG.md` trước khi viết mã, `todo-plan` đạt 8/8 test ngay ở Lần 0 so với 7/8 của `todo-vibe`, qua đó giảm tổng số lượt gửi cho agent từ 5 xuống 4 lượt.
3. Trong bảng số liệu `kiem_tra.mjs so-sanh`, tổng số tệp đổi của `todo-plan` là 8 (do gộp cả `NHAT_KY.md` vào từng commit `Lần k`) so với 4 của `todo-vibe` (commit `NHAT_KY.md` riêng sau Lần 3), còn nếu chỉ tính tệp mã `todo.js` thì cả hai đều là 4.
4. Kết quả của agent không cố định giữa hai lần chạy và ở đây hai repo còn thực hiện trong hai phiên làm việc khác nhau, nên một lần so sánh với 25 test này chưa đủ để rút ra kết luận chung cho mọi trường hợp.
