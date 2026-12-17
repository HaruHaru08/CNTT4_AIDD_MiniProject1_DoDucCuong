**Spec:** `docs/specs/library.md`

### Task 1: Hiển thị danh sách và khung lệnh
**Files:** Modify `src/app.js`; Modify `src/dates.js` nếu cần helper.
**Interfaces:** Consumes `readData` từ `src/store.js` và `today()` từ `src/dates.js`; Produces hàm `run(params)` có `books` và khối cách dùng.
1. Cập nhật USAGE để thêm dòng `search <từ khóa>`.
2. Khi params không có lệnh hoặc lệnh không thuộc hợp đồng, trả khối cách dùng bằng `errors`, mã thoát 1.
3. Với `books`, đọc `books.json` và `loans.json`, tính số bản còn = `copies - số phiếu chưa trả`, in theo thứ tự dữ liệu.
4. Dừng để kiểm diff; không commit.
Run: `node scripts/try.js books`
Expected: 8 dòng `S01` đến `S08` đúng số còn; dòng cuối `mã thoát 0`.
Run: `node scripts/try.js unknown`
Expected: khối `Cách dùng:` và dòng thêm `search <từ khóa>`; `mã thoát 1`.

### Task 2: Mượn sách theo quy định
**Files:** Modify `src/app.js`.
**Interfaces:** Consumes `readData`/`writeData` từ Task 1 cùng `today()`, `addDays()`; Produces thêm phiếu và cập nhật dữ liệu qua bản sao `APP_DATA`.
1. Kiểm thiếu tham số trước, sau đó chuẩn hóa mã bằng trim + uppercase để tìm sách, bạn đọc và phiếu.
2. Kiểm theo thứ tự: không có sách, không có bạn đọc, bạn đọc quá hạn, đang giữ 3 cuốn, sách hết bản.
3. Khi hợp lệ, tạo mã phiếu lớn nhất đang có +1 đủ 3 chữ số, lưu ngày mượn/hạn/trả null và in dòng thành công.
4. Dừng để kiểm diff; không commit.
Run: `node scripts/try.js borrow s03 bd05`
Expected: `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` và `mã thoát 0`.
Run: `node scripts/try.js borrow S99 BD05`
Expected: `Không có sách S99` và `mã thoát 1`.
Run: `node scripts/try.js borrow S03 BD09`
Expected: `Không có bạn đọc BD09` và `mã thoát 1`.
Run: `node scripts/try.js borrow S03 BD04`
Expected: `BD04 có sách quá hạn, cần trả trước khi mượn` và `mã thoát 1`.
Run: `node scripts/try.js borrow S03 BD03`
Expected: `BD03 đang mượn 3 cuốn, không mượn thêm được` và `mã thoát 1`.
Run: `node scripts/try.js borrow S02 BD05`
Expected: `Sách S02 đã hết bản` và `mã thoát 1`.
Run: `node scripts/try.js borrow`
Expected: `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>` và `mã thoát 1`.

### Task 3: Trả sách và kiểm phiếu
**Files:** Modify `src/app.js`.
**Interfaces:** Consumes các dữ liệu và ngày từ Task 2; Produces cập nhật `return_date` qua `APP_DATA`.
1. Chuẩn hóa mã phiếu và kiểm thiếu tham số, không có phiếu, phiếu đã trả theo thứ tự hợp đồng.
2. Ghi `return_date` bằng `today()`; nếu trễ, tính `daysBetween(due_date, today())` và nêu số ngày.
3. Dừng để kiểm diff; không commit.
Run: `node scripts/try.js return PM004`
Expected: `Đã trả phiếu PM004: S03 của BD03` và `mã thoát 0`.
Run: `node scripts/try.js return PM003`
Expected: `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` và `mã thoát 0`.
Run: `node scripts/try.js return PM001`
Expected: `Phiếu PM001 đã trả ngày 02/12/2026` và `mã thoát 1`.
Run: `node scripts/try.js return PM999`
Expected: `Không có phiếu PM999` và `mã thoát 1`.
Run: `node scripts/try.js return`
Expected: `Cách dùng: node src/app.js return <mã phiếu>` và `mã thoát 1`.

### Task 4: Liệt kê phiếu quá hạn
**Files:** Modify `src/app.js`.
**Interfaces:** Consumes phiếu và hàm ngày từ các task trước; Produces danh sách quá hạn đã sắp theo hạn rồi mã.
1. Lọc phiếu chưa trả có `due_date < today()`; sắp theo `due_date`, sau đó mã phiếu.
2. In đúng cột theo hợp đồng; nếu rỗng in `Không có phiếu quá hạn`.
3. Dừng để kiểm diff; không commit.
Run: `node scripts/try.js overdue`
Expected: PM003 trước PM009, hai dòng trễ 8 và 3 ngày; `mã thoát 0`.
Run: `node scripts/try.js overdue + return PM003 + return PM009`
Expected: với chuỗi nối, dòng cuối hiển thị `Không có phiếu quá hạn` và `mã thoát 0`.

### Task 5: Tìm sách theo tên hoặc tác giả
**Files:** Modify `src/app.js`; Modify `AGENTS.md` để thêm dòng lệnh `search`.
**Interfaces:** Consumes danh sách sách/phiếu từ Task 1 và chuẩn hóa chuỗi riêng trong app; Produces các dòng khớp theo thứ tự dữ liệu.
1. Ghép các tham số sau `search` thành một chuỗi, bỏ khoảng trắng hai đầu.
2. Thiếu chuỗi thì in `Cách dùng: node src/app.js search <từ khóa>` và mã thoát 1.
3. Chuẩn hóa chữ thường và bỏ dấu để tìm trong `name` hoặc `author`; không phân biệt hoa thường/dấu.
4. In dòng sách theo cùng định dạng `books`, theo thứ tự dữ liệu; không khớp thì in `Không tìm thấy sách phù hợp <chuỗi gốc>` và mã thoát 1.
5. Dừng để kiểm diff; không commit.
Run: `node scripts/try.js search mạng`
Expected: `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` và `mã thoát 0`.
Run: `node scripts/try.js search hung`
Expected: `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` và `mã thoát 0`.
Run: `node scripts/try.js search MẠNG`
Expected: `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` và `mã thoát 0`.
Run: `node scripts/try.js search xyz`
Expected: `Không tìm thấy sách phù hợp xyz` và `mã thoát 1`.
Run: `node scripts/try.js search`
Expected: `Cách dùng: node src/app.js search <từ khóa>` và `mã thoát 1`.
