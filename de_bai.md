## P3. Phản biện báo cáo tuần do agent viết

- Mức AI: AI-2 (được giao agent rà soát và sửa; mọi đề xuất phải tự kiểm chứng bằng lệnh và ghi vào nhật ký)
- Mức: Phân tích (nâng cao, tùy chọn)
- Kiến thức: cả bốn lesson; nhật ký giữ - sửa - loại bỏ

**Bối cảnh.** Chị Linh cần dòng báo cáo tuần: tổng số việc, số đã xong, quá hạn, chưa có hạn và việc gần nhất phải làm (việc chưa xong có hạn sớm nhất, từ hôm nay trở đi). Màn hình lịch sử vẫn dùng danh sách gốc. Agent đã viết xong trong `todo-app` và báo: "Đã thêm báo cáo tuần". Thay đổi có một số vấn đề; đề không nói bao nhiêu, ở đâu.

**Yêu cầu.**

1. Commit bản agent giao trước khi làm gì khác.
2. Làm lộ từng vấn đề bằng lệnh (`npm test`, `node thu_bao_cao.js`, `git diff`...), chỉ ra dòng, sửa; phần ngoài phạm vi thì loại bỏ. Không sửa tệp test.
3. Commit bản đã sửa. Ghi `nhat_ky.md`: ít nhất 5 dòng, ít nhất 2 dòng "Giữ"; đề xuất nào của agent bạn không nhận cũng ghi vào.

**Đầu vào.** Thư mục `todo-app`.

**Đầu ra.** Repo `todo-app` (ít nhất 2 commit, `git status` sạch) và `nhat_ky.md`:

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `src/report.js` dòng 12 | Giữ | ... | Kết quả lệnh |
| ... | Giữ, Sửa hoặc Loại bỏ | ... | ... |
