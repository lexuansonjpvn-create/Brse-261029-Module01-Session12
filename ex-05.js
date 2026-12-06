// --- Bài 1: In dãy Fibonacci ra Console ---
let nFib = Number(prompt("[Bài 1] Nhập số lượng số Fibonacci muốn in:"));

if (!Number.isInteger(nFib) || nFib <= 0) {
  console.log("[Bài 1] Lỗi: Vui lòng nhập số nguyên dương hợp lệ!");
} else {
  let fibList = [];
  let f0 = 0;
  let f1 = 1;

  for (let i = 0; i < nFib; i++) {
    fibList.push(f0);
    let next = f0 + f1;
    f0 = f1;
    f1 = next;
  }

  console.log(`[Bài 1] ${nFib} số Fibonacci đầu tiên: ${fibList.join(", ")}`);
}

// --- Bài 2: Tính giai thừa ra Console ---
let nFact = Number(prompt("[Bài 2] Nhập số nguyên dương cần tính giai thừa:"));

if (!Number.isInteger(nFact) || nFact < 0) {
  console.log("[Bài 2] Lỗi: Vui lòng nhập số nguyên không âm (>= 0)!");
} else {
  let factorial = 1;
  let i = 1;

  while (i <= nFact) {
    factorial *= i;
    i++;
  }

  console.log(`[Bài 2] ${nFact}! = ${factorial}`);
}

// --- Bài 3: In 4 tam giác vuông ra Console ---
const rows = 5;

// 1. Góc vuông ở dưới bên trái
let tri1 = "";
for (let r = 1; r <= rows; r++) {
  for (let c = 1; c <= r; c++) {
    tri1 += "*";
  }
  tri1 += "\n";
}

// 2. Góc vuông ở trên bên trái
let tri2 = "";
for (let r = rows; r >= 1; r--) {
  for (let c = 1; c <= r; c++) {
    tri2 += "*";
  }
  tri2 += "\n";
}

// 3. Góc vuông ở dưới bên phải
let tri3 = "";
for (let r = 1; r <= rows; r++) {
  for (let s = 1; s <= rows - r; s++) {
    tri3 += " ";
  }
  for (let c = 1; c <= r; c++) {
    tri3 += "*";
  }
  tri3 += "\n";
}

// 4. Góc vuông ở trên bên phải
let tri4 = "";
for (let r = rows; r >= 1; r--) {
  for (let s = 1; s <= rows - r; s++) {
    tri4 += " ";
  }
  for (let c = 1; c <= r; c++) {
    tri4 += "*";
  }
  tri4 += "\n";
}

console.log("[Bài 3] Góc vuông dưới bên trái:\n" + tri1);
console.log("[Bài 3] Góc vuông trên bên trái:\n" + tri2);
console.log("[Bài 3] Góc vuông dưới bên phải:\n" + tri3);
console.log("[Bài 3] Góc vuông trên bên phải:\n" + tri4);

// --- Bài 4: In hình chữ nhật rỗng ra Console ---
let rectRows = 5;
let rectCols = 20;
let hollowRect = "";

for (let r = 1; r <= rectRows; r++) {
  for (let c = 1; c <= rectCols; c++) {
    if (r === 1 || r === rectRows || c === 1 || c === rectCols) {
      hollowRect += "*";
    } else {
      hollowRect += " ";
    }
  }
  hollowRect += "\n";
}

console.log("[Bài 4] Hình chữ nhật rỗng:\n" + hollowRect);

// --- Bài 5: Tính lãi ngân hàng (lãi kép) ra Console ---
let principal = Number(prompt("[Bài 5] Nhập số tiền ban đầu (VNĐ):"));
let months = Number(prompt("[Bài 5] Nhập số tháng cho vay:"));
let monthlyRatePercent = Number(prompt("[Bài 5] Nhập lãi suất hàng tháng (%):"));

if (
  Number.isNaN(principal) ||
  Number.isNaN(months) ||
  Number.isNaN(monthlyRatePercent) ||
  principal <= 0 ||
  months <= 0 ||
  monthlyRatePercent < 0
) {
  console.log("[Bài 5] Lỗi: Vui lòng nhập các thông số hợp lệ!");
} else {
  let rate = monthlyRatePercent / 100;
  let totalAmount = principal;

  for (let m = 1; m <= months; m++) {
    totalAmount += totalAmount * rate;
  }

  let totalInterest = totalAmount - principal;
  console.log(
    `[Bài 5] Sau ${months} tháng:\n` +
      `- Tiền lãi: ${Math.round(totalInterest).toLocaleString("vi-VN")} đ\n` +
      `- Tổng gốc + lãi: ${Math.round(totalAmount).toLocaleString("vi-VN")} đ`
  );
}