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

  if (command === "borrow") {
    const bookCode = normalizeCode(params[1]);
    const readerCode = normalizeCode(params[2]);

    if (!bookCode || !readerCode) {
      return {
        code: 1,
        errors: ["Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>"],
      };
    }

    const books = readData("books");
    const readers = readData("readers");
    const loans = readData("loans");
    const book = books.find((item) => item.code.toUpperCase() === bookCode);
    if (!book) {
      return { code: 1, errors: [`Không có sách ${bookCode}`] };
    }

    const reader = readers.find(
      (item) => item.code.toUpperCase() === readerCode,
    );
    if (!reader) {
      return { code: 1, errors: [`Không có bạn đọc ${readerCode}`] };
    }

    const activeLoans = loans.filter(
      (loan) =>
        loan.reader.toUpperCase() === readerCode && loan.return_date === null,
    );
    const hasOverdue = activeLoans.some((loan) => loan.due_date < today());
    if (hasOverdue) {
      return {
        code: 1,
        errors: [`${readerCode} có sách quá hạn, cần trả trước khi mượn`],
      };
    }

    if (activeLoans.length >= 3) {
      return {
        code: 1,
        errors: [`${readerCode} đang mượn 3 cuốn, không mượn thêm được`],
      };
    }

    if (availableCopies(book, loans) <= 0) {
      return { code: 1, errors: [`Sách ${bookCode} đã hết bản`] };
    }

    const maxNumber = loans.reduce((max, loan) => {
      const number = Number(String(loan.code).replace(/^PM/, ""));
      return Number.isFinite(number) ? Math.max(max, number) : max;
    }, 0);
    const newCode = `PM${String(maxNumber + 1).padStart(3, "0")}`;
    const borrowDate = today();
    const dueDate = addDays(borrowDate, 14);
    loans.push({
      code: newCode,
      book: book.code,
      reader: reader.code,
      borrow_date: borrowDate,
      due_date: dueDate,
      return_date: null,
    });
    writeData("loans", loans);
    return {
      code: 0,
      lines: [
        `Đã tạo phiếu ${newCode}: ${book.code} cho ${reader.code}, hạn trả ${formatDate(dueDate)}`,
      ],
    };
  }

  if (command === "return") {
    const loanCode = normalizeCode(params[1]);
    if (!loanCode) {
      return {
        code: 1,
        errors: ["Cách dùng: node src/app.js return <mã phiếu>"],
      };
    }

    const loans = readData("loans");
    const loan = loans.find((item) => item.code.toUpperCase() === loanCode);
    if (!loan) {
      return { code: 1, errors: [`Không có phiếu ${loanCode}`] };
    }

    if (loan.return_date !== null) {
      return {
        code: 1,
        errors: [
          `Phiếu ${loan.code} đã trả ngày ${formatDate(loan.return_date)}`,
        ],
      };
    }

    loan.return_date = today();
    writeData("loans", loans);
    const lateDays = daysBetween(loan.due_date, loan.return_date);
    const suffix = lateDays > 0 ? ` (trễ ${lateDays} ngày)` : "";
    return {
      code: 0,
      lines: [
        `Đã trả phiếu ${loan.code}: ${loan.book} của ${loan.reader}${suffix}`,
      ],
    };
  }

  if (command === "overdue") {
    const loans = readData("loans");
    const overdueLoans = loans
      .filter((loan) => loan.return_date === null && loan.due_date < today())
      .sort(
        (a, b) =>
          a.due_date.localeCompare(b.due_date) || a.code.localeCompare(b.code),
      );

    if (!overdueLoans.length) {
      return { code: 0, lines: ["Không có phiếu quá hạn"] };
    }

    const lines = overdueLoans.map((loan) => {
      const lateDays = daysBetween(loan.due_date, today());
      return `${loan.code} | ${loan.book} | ${loan.reader} | hạn ${formatDate(
        loan.due_date,
      )} | trễ ${lateDays} ngày`;
    });
    return { code: 0, lines };
  }

  if (command === "search") {
    const keyword = params.slice(1).join(" ").trim();
    if (!keyword) {
      return {
        code: 1,
        errors: ["Cách dùng: node src/app.js search <từ khóa>"],
      };
    }

    const normalizeSearch = (value) =>
      String(value)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[đĐ]/g, "d");
    const needle = normalizeSearch(keyword);
    const books = readData("books");
    const loans = readData("loans");
    const matches = books.filter((book) => {
      const haystack = normalizeSearch(`${book.name} ${book.author}`);
      return haystack.includes(needle);
    });

    if (!matches.length) {
      return { code: 1, errors: [`Không tìm thấy sách phù hợp ${keyword}`] };
    }

    return { code: 0, lines: matches.map((book) => bookLine(book, loans)) };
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
