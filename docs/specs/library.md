Người duyệt: Sinh viên
Trạng thái: đã duyệt

## User story

Là quản lý thư viện câu lạc bộ, mình muốn tìm sách theo một từ khóa trong tên hoặc tên tác giả mà không phân biệt chữ hoa/thường và dấu để mình trả lời nhanh còn hay hết bản.

## Tiêu chí chấp nhận

1. `node scripts/try.js books` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` và 7 dòng sách còn lại theo thứ tự dữ liệu → mã thoát 0
2. `node scripts/try.js borrow s03 bd05` → `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` → mã thoát 0
3. `node scripts/try.js borrow S99 BD05` → `Không có sách S99` → mã thoát 1
4. `node scripts/try.js borrow S03 BD09` → `Không có bạn đọc BD09` → mã thoát 1
5. `node scripts/try.js borrow S03 BD04` → `BD04 có sách quá hạn, cần trả trước khi mượn` → mã thoát 1
6. `node scripts/try.js borrow S03 BD03` → `BD03 đang mượn 3 cuốn, không mượn thêm được` → mã thoát 1
7. `node scripts/try.js borrow S02 BD05` → `Sách S02 đã hết bản` → mã thoát 1
8. `node scripts/try.js borrow` → `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>` → mã thoát 1
9. `node scripts/try.js return PM004` → `Đã trả phiếu PM004: S03 của BD03` → mã thoát 0
10. `node scripts/try.js return PM003` → `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` → mã thoát 0
11. `node scripts/try.js return PM001` → `Phiếu PM001 đã trả ngày 02/12/2026` → mã thoát 1
12. `node scripts/try.js return PM999` → `Không có phiếu PM999` → mã thoát 1
13. `node scripts/try.js return` → `Cách dùng: node src/app.js return <mã phiếu>` → mã thoát 1
14. `node scripts/try.js overdue` → `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày` rồi `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày` → mã thoát 0
15. `node scripts/try.js return PM003 + return PM009 + overdue` → `Không có phiếu quá hạn` → mã thoát 0
16. `node scripts/try.js search mạng` → `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` → mã thoát 0
17. `node scripts/try.js search hung` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` → mã thoát 0
18. `node scripts/try.js search MẠNG` → `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` → mã thoát 0
19. `node scripts/try.js search xyz` → `Không tìm thấy sách phù hợp xyz` → mã thoát 1
20. `node scripts/try.js search` → `Cách dùng: node src/app.js search <từ khóa>` → mã thoát 1

## Ngoài phạm vi

- Không phân trang, không sắp xếp nâng cao và không lưu lịch sử tìm kiếm.
- Không thêm/sửa/xóa sách bằng lệnh dòng lệnh; chị Ngọc tự sửa `data/books.json`.
- Không thay đổi hợp đồng bốn lệnh hoặc dữ liệu thật trong `data/`.
