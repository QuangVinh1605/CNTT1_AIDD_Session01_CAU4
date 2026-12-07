# P3. Nhật ký phản biện báo cáo tuần (`todo-app`)

## 1. Bảng giữ – sửa – loại bỏ

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `src/filters.js` dòng 1-6 (`todayLocal`) | Giữ | Tính ngày `'YYYY-MM-DD'` theo giờ máy (`getFullYear`, `getMonth() + 1`, `getDate()`), không phụ thuộc giờ UTC. | Chạy `node thu_bao_cao.js` với `TZ=UTC` và `TZ=America/New_York` đều ra cùng kết quả; `npm test` qua 2/2 test của `test/filters.test.js`. |
| `src/filters.js` dòng 9 (`t.due <= today`) | Loại bỏ | Agent sửa `<` thành `<=` trong `overdue` (ngoài phạm vi thêm báo cáo tuần), khiến việc đến hạn hôm nay (`T2`) bị tính nhầm là quá hạn và làm sai số `Quá hạn`. Bỏ phần `<=`, khôi phục `Boolean(t.due) && t.due < today`. | Trước khi sửa: `npm test` trượt 2/4 test (`09:00 ngày 07/12: chỉ T1 quá hạn` ra `'T1,T2'` thay vì `'T1'`; `tiêu đề đếm việc quá hạn lúc 09:00 ngày 07/12` ra `'Việc của nhóm · 2 quá hạn'`). Sau khi khôi phục `<`: `npm test` đạt `tests 4, pass 4, fail 0`. |
| `src/report.js` dòng 5-8 (`today`, `done`, `late`, `noDue`) | Giữ | Tái sử dụng `todayLocal(now)` và `overdue(tasks, now)` từ `src/filters.js`, đếm đúng số việc đã xong (`t.done`) và chưa có hạn (`!t.due`). | `node thu_bao_cao.js` sau khi sửa `filters.js` và `report.js` in `Tổng 4 · Xong 1 · Quá hạn 1 · Chưa có hạn 1`, khớp danh sách `T1–T4`. |
| `src/report.js` dòng 9 (`tasks.sort((a, b) => a.due.localeCompare(b.due))`) | Sửa | Mắc hai lỗi: gọi `.localeCompare` trên `due: null` (`T4`) gây crash `TypeError`, và `tasks.sort(...)` làm biến đổi thứ tự mảng `tasks` gốc của màn hình lịch sử; đổi thành lọc ra mảng mới trước rồi mới `.sort(...)`. | Trước khi sửa: `node thu_bao_cao.js` và `node src/app.js` đều văng `TypeError: Cannot read properties of null (reading 'localeCompare')` tại `src/report.js:9:45`. Sau khi sửa: `node thu_bao_cao.js` in `Trước: T1,T2,T3,T4` và `Sau: T1,T2,T3,T4`; thử với mảng chưa sắp thứ tự (`A,B,C,D`) vẫn giữ nguyên `Order preserved: A,B,C,D`. |
| `src/report.js` dòng 10 (`sorted.find(t => !t.done && t.due >= today)`) | Sửa | Gộp điều kiện lọc `!t.done && Boolean(t.due) && t.due >= today` trước `.sort(...)` rồi lấy phần tử đầu `[0]`, tránh phụ thuộc ép kiểu `null >= today` và chỉ sắp xếp các việc hợp lệ. | Thử `weeklyReport` lúc `09:00 07/12` cho `Gần nhất: Họp nhóm` (`T2`); lúc `09:00 08/12` (hết việc tương lai) cho `Gần nhất: không có`; mảng lộn xộn vẫn chọn đúng việc có hạn sớm nhất `>= today`. |
| `src/report.js` dòng 11-12 (`nextTitle` và chuỗi kết quả) | Giữ | Xử lý trường hợp không có việc gần nhất (`'không có'`) và in đủ 5 chỉ số chị Linh yêu cầu. | `node thu_bao_cao.js` in `Tổng 4 · Xong 1 · Quá hạn 1 · Chưa có hạn 1 · Gần nhất: Họp nhóm`; kiểm thử ngày `08/12` in `Gần nhất: không có`. |
| `src/app.js` dòng 3-6 (gọi `weeklyReport` với `const now = new Date()`) | Giữ | Dùng chung một mốc `now` cho `renderTitle` và `weeklyReport`, in dòng báo cáo tuần đúng yêu cầu. | `node src/app.js` thoát mã `0`, in `Việc của nhóm · 1 quá hạn` và `Tổng 4 · Xong 1 · Quá hạn 1 · Chưa có hạn 1 · Gần nhất: Họp nhóm`. |
| `src/tasks.js` dòng 5 (`T4`) và toàn bộ `test/*.test.js` | Giữ | `T4` (`due: null`) cần để kiểm tra mục chưa có hạn; các tệp test gốc được giữ nguyên không sửa. | `git diff 81e35f9..8a547f9 --stat` chỉ gồm `src/filters.js` và `src/report.js`; cả 3 tệp trong `test/` nguyên vẹn và `npm test` đạt `4/4`. |

## 2. Những đề xuất / thay đổi của agent không nhận

1. **Thay đổi `t.due <= today` trong `src/filters.js` dòng 9**: Không nhận vì ngoài phạm vi nhiệm vụ thêm báo cáo tuần và làm sai định nghĩa "quá hạn" (hạn trước hôm nay), khiến `npm test` trượt 2/4 test.
2. **Sắp xếp trực tiếp `tasks.sort(...)` không kiểm tra `due: null` trong `src/report.js` dòng 9**: Không nhận vì vừa gây lỗi `TypeError` khi gặp `T4` (`due: null`), vừa làm thay đổi mảng `tasks` gốc trái với yêu cầu màn hình lịch sử giữ nguyên danh sách gốc.
3. **Không đụng vào các tệp `test/*.test.js`**: Giữ nguyên bộ test làm chuẩn đối chiếu, không sửa kỳ vọng của test để chiều theo mã sai.

## 3. Lịch sử commit và kiểm tra cuối (`todo-app`)

```text
$ git log --oneline
8a547f9 (HEAD -> main) Sửa lỗi quá hạn và báo cáo tuần không làm đổi danh sách gốc
81e35f9 Bản agent giao: thêm báo cáo tuần

$ git status --short
(trống — working tree sạch)

$ npm test
✔ 09:00 ngày 07/12: chỉ T1 quá hạn
✔ 06:30 ngày 08/12: T1 và T2 quá hạn
✔ tiêu đề đếm việc quá hạn lúc 09:00 ngày 07/12
✔ đánh dấu T2 đã xong, không đổi danh sách gốc
ℹ tests 4
ℹ pass 4
ℹ fail 0

$ node thu_bao_cao.js
Trước: T1,T2,T3,T4
Tổng 4 · Xong 1 · Quá hạn 1 · Chưa có hạn 1 · Gần nhất: Họp nhóm
Sau: T1,T2,T3,T4
```
