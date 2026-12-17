// Thư viện câu lạc bộ đọc sách. Chạy: node src/app.js <lệnh> [tham số]
// Hợp đồng các lệnh (kết quả in ra, câu lỗi, mã thoát): docs/contract.md.
const { readData, writeData } = require("./store");
const { today, addDays, daysBetween, formatDate } = require("./dates");

const USAGE = [
  "Cách dùng:",
  "  node src/app.js books                           danh sách sách và số bản còn",
  "  node src/app.js borrow <mã sách> <mã bạn đọc>   tạo phiếu mượn, hạn trả sau 14 ngày",
  "  node src/app.js return <mã phiếu>               trả sách",
  "  node src/app.js overdue                         phiếu quá hạn chưa trả",
  "  node src/app.js search <từ khóa>                tìm sách theo tên hoặc tác giả",
];

function normalizeCode(value) {
  return String(value || "")
    .trim()
    .toUpperCase();
}

function availableCopies(book, loans) {
  const borrowed = loans.filter(
    (loan) => loan.book === book.code && loan.return_date === null,
  ).length;
  return book.copies - borrowed;
}

function bookLine(book, loans) {
  return `${book.code} | ${book.name} | ${book.author} | còn ${availableCopies(book, loans)}/${book.copies}`;
}

// Chạy một lệnh. params: mảng chữ sau "node src/app.js".
// Trả { code: mã thoát, lines: các dòng in ra màn hình (console.log), errors: các dòng báo lỗi (console.error) }.
// Chưa làm lệnh nào: lệnh nào cũng trả cách dùng, mã thoát 1.
function run(params) {
  const command = String(params[0] || "").toLowerCase();

  if (command === "books") {
    const books = readData("books");
    const loans = readData("loans");
    return { code: 0, lines: books.map((book) => bookLine(book, loans)) };
  }

  return { code: 1, errors: USAGE };
}

if (require.main === module) {
  const result = run(process.argv.slice(2));
  if (result.lines) console.log(result.lines.join("\n"));
  if (result.errors) console.error(result.errors.join("\n"));
  process.exitCode = result.code;
}

module.exports = { run, USAGE };
