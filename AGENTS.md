# Quy ước repo thư viện

## Lệnh

- Chạy app: `node src/app.js <lệnh> [tham số]`.
- Chạy thử bản sao dữ liệu: `node scripts/try.js books` hoặc thay lệnh hợp đồng.
- Tìm sách thử: `node scripts/try.js search mạng`.
- Chạy test hợp đồng: `npm test`.
- Kiểm Git: `git status --short` và `git diff`.
- Đọc/ghi dữ liệu chỉ qua `readData` và `writeData` trong `src/store.js`.
- Hôm nay chỉ lấy qua `today()` trong `src/dates.js`.

## Cấu trúc thư mục

- `src/app.js`: điều phối lệnh và in kết quả/lỗi.
- `src/store.js`: đọc ghi dữ liệu JSON qua `readData`, `writeData`.
- `src/dates.js`: ngày, cộng ngày, khoảng cách ngày, định dạng ngày.
- `data/`: dữ liệu thật của thư viện, không sửa tay trong task.
- `docs/contract.md`: hợp đồng cố định, không được sửa.
- `docs/specs/library.md`: spec đã duyệt; `docs/plans/library.md`: plan đã duyệt.

## Quy ước code

- Viết Node thuần CommonJS; không cài gói npm.
- Mã sách, bạn đọc, phiếu nhập không phân biệt hoa thường nhưng câu in dùng mã viết hoa trong dữ liệu.
- Thành công dùng `console.log`, lỗi người dùng dùng `console.error`, mã thoát 0/1.
- Giữ thứ tự kiểm lỗi, dữ liệu nguyên không đổi khi lỗi.
- In đúng từng chữ và định dạng ngày theo `docs/contract.md`.

## Không được làm

- Không sửa dữ liệu thật trong `data/`, test hợp đồng `test/contract.test.js`, hay hợp đồng `docs/contract.md`.
- Không chạy `npm install`/cài gói, không sửa `scripts/`, `package.json` trong task.
- Không tự commit hoặc gộp nhiều task trong một commit.
- Không tạo giao diện hay thay đổi phần nằm ngoài spec đã duyệt.
